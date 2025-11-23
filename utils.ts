import { FuelStop, Location, RouteResult, RouteSegment } from './types';
import { FUEL_STOPS } from './fuel-data';

const MAX_RANGE_MILES = 500;
const MILES_PER_GALLON = 10;

// Helper to decode OSRM polyline if needed (OSRM usually returns geojson if requested)
// For simplicity, we will use the raw coordinates from OSRM's geometry property if configured

export const searchLocation = async (query: string): Promise<Location[]> => {
  if (!query) return [];
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=us`);
    const data = await response.json();
    return data.map((item: any) => ({
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      label: item.display_name
    }));
  } catch (e) {
    console.error("Geocoding error", e);
    return [];
  }
};

export const getRoute = async (start: Location, end: Location): Promise<RouteResult | null> => {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson&steps=true`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.routes || data.routes.length === 0) {
      return null;
    }

    const route = data.routes[0];
    const coordinates: [number, number][] = route.geometry.coordinates; // [lon, lat]
    const totalDistanceMeters = route.distance;
    const totalDistanceMiles = totalDistanceMeters * 0.000621371;

    // Logic to find optimal stops
    const stops = calculateOptimalStops(coordinates, totalDistanceMiles);
    
    const totalFuelNeeded = totalDistanceMiles / MILES_PER_GALLON;
    // Weighted average cost or cost based on stops
    let weightedCost = 0;
    if(stops.length > 0) {
         // Simple cost logic: (Total Distance / MPG) * Average of selected stops price
         // A more complex one would track leg-by-leg.
         const avgPrice = stops.reduce((acc, s) => acc + s["Retail Price"], 0) / stops.length;
         weightedCost = totalFuelNeeded * avgPrice;
    } else {
        // If no stops needed (short trip) or no data, assume average national price (mocked)
        weightedCost = totalFuelNeeded * 3.45;
    }

    return {
      geometry: route.geometry,
      distance: totalDistanceMiles,
      stops: stops,
      totalCost: weightedCost,
      start,
      end
    };

  } catch (e) {
    console.error("Routing error", e);
    return null;
  }
};

// Simple Haversine distance in miles
const getDistanceFromLatLonInMiles = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 3959; // Radius of the earth in miles
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const deg2rad = (deg: number) => {
  return deg * (Math.PI / 180);
};

const calculateOptimalStops = (coordinates: [number, number][], totalMiles: number): FuelStop[] => {
    // Note: coordinates are [lon, lat] in OSRM GeoJSON
    
    if (totalMiles <= MAX_RANGE_MILES) {
        return []; // No stops needed
    }

    const stops: FuelStop[] = [];
    let currentDist = 0;
    // How many miles we traverse per coordinate roughly? 
    // We need to traverse the line string to find points near the 450 mile mark (safety buffer)
    
    // Simplified traversal:
    // We need a stop roughly every 450 miles.
    const stopInterval = 450;
    let distanceAccumulator = 0;
    let lastCoord = coordinates[0];

    // Only consider fuel stops that actually have coordinates in our augmented dataset
    const availableStops = FUEL_STOPS.filter(s => s.lat && s.lng);

    for (let i = 1; i < coordinates.length; i++) {
        const coord = coordinates[i];
        // Dist between current coord and last coord
        const distSegment = getDistanceFromLatLonInMiles(lastCoord[1], lastCoord[0], coord[1], coord[0]);
        distanceAccumulator += distSegment;
        lastCoord = coord;

        if (distanceAccumulator >= stopInterval) {
            // We need a stop around here (current coordinate).
            // Find cheapest stop within 50 miles of current coord.
            const bestStop = findCheapestStopNear(coord[1], coord[0], 50, availableStops);
            if (bestStop) {
                stops.push(bestStop);
            }
            // Reset accumulator (simulating refuel)
            distanceAccumulator = 0;
        }
    }

    return stops;
};

const findCheapestStopNear = (lat: number, lng: number, radiusMiles: number, candidates: FuelStop[]): FuelStop | null => {
    let bestStop: FuelStop | null = null;
    let minPrice = Infinity;

    for (const stop of candidates) {
        if (!stop.lat || !stop.lng) continue;
        const dist = getDistanceFromLatLonInMiles(lat, lng, stop.lat, stop.lng);
        if (dist <= radiusMiles) {
            if (stop["Retail Price"] < minPrice) {
                minPrice = stop["Retail Price"];
                bestStop = stop;
            }
        }
    }
    return bestStop;
};
