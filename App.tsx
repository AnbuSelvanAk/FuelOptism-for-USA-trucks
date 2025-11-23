import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search, MapPin, Fuel, Navigation, DollarSign, Loader2, AlertCircle } from 'lucide-react';
import { Location, RouteResult } from './types';
import { searchLocation, getRoute } from './utils';

// Fix Leaflet marker icons
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Fuel Icon
const fuelIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/1584/1584808.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

function SetMapBounds({ bounds }: { bounds: any }) {
  const map = useMap();
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [bounds, map]);
  return null;
}

const App: React.FC = () => {
  const [startQuery, setStartQuery] = useState('');
  const [endQuery, setEndQuery] = useState('');
  const [startLoc, setStartLoc] = useState<Location | null>(null);
  const [endLoc, setEndLoc] = useState<Location | null>(null);
  const [routeData, setRouteData] = useState<RouteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Suggestions state
  const [startSuggestions, setStartSuggestions] = useState<Location[]>([]);
  const [endSuggestions, setEndSuggestions] = useState<Location[]>([]);

  const handleSearch = async (query: string, type: 'start' | 'end') => {
    if (query.length < 3) return;
    const results = await searchLocation(query);
    if (type === 'start') setStartSuggestions(results);
    else setEndSuggestions(results);
  };

  const selectLocation = (loc: Location, type: 'start' | 'end') => {
    if (type === 'start') {
      setStartLoc(loc);
      setStartQuery(loc.label);
      setStartSuggestions([]);
    } else {
      setEndLoc(loc);
      setEndQuery(loc.label);
      setEndSuggestions([]);
    }
  };

  const calculateRoute = async () => {
    if (!startLoc || !endLoc) {
      setError("Please select both start and finish locations.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await getRoute(startLoc, endLoc);
      if (result) {
        setRouteData(result);
      } else {
        setError("Could not calculate a driving route between these points.");
      }
    } catch (e) {
      setError("An error occurred while calculating the route.");
    } finally {
      setLoading(false);
    }
  };

  const getBounds = () => {
    if (!routeData) return null;
    const coordinates = routeData.geometry.coordinates;
    // GeoJSON is lon, lat. Leaflet needs lat, lon
    const latLngs = coordinates.map((coord: number[]) => [coord[1], coord[0]]);
    return L.latLngBounds(latLngs as L.LatLngExpression[]);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4 shadow-md flex items-center space-x-3 z-20">
        <Fuel className="w-8 h-8" />
        <h1 className="text-2xl font-bold tracking-tight">FuelOptim</h1>
        <span className="text-sm bg-blue-600 px-3 py-1 rounded-full">USA Route Planner</span>
      </header>

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Sidebar / Controls */}
        <div className="w-full md:w-96 bg-white shadow-lg z-10 flex flex-col h-full border-r border-slate-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            
            {/* Input Section */}
            <div className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-1">Start Location</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                    placeholder="e.g. New York, NY"
                    value={startQuery}
                    onChange={(e) => {
                        setStartQuery(e.target.value);
                        handleSearch(e.target.value, 'start');
                    }}
                  />
                </div>
                {startSuggestions.length > 0 && (
                  <ul className="absolute z-50 w-full bg-white mt-1 border border-slate-200 rounded-md shadow-lg max-h-60 overflow-auto">
                    {startSuggestions.map((s, i) => (
                      <li key={i} className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm border-b border-slate-50 last:border-0" onClick={() => selectLocation(s, 'start')}>
                        {s.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-1">Finish Location</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-red-600" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
                    placeholder="e.g. Los Angeles, CA"
                    value={endQuery}
                    onChange={(e) => {
                        setEndQuery(e.target.value);
                        handleSearch(e.target.value, 'end');
                    }}
                  />
                </div>
                 {endSuggestions.length > 0 && (
                  <ul className="absolute z-50 w-full bg-white mt-1 border border-slate-200 rounded-md shadow-lg max-h-60 overflow-auto">
                    {endSuggestions.map((s, i) => (
                      <li key={i} className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm border-b border-slate-50 last:border-0" onClick={() => selectLocation(s, 'end')}>
                        {s.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                onClick={calculateRoute}
                disabled={loading}
                className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {loading ? (
                  <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                ) : (
                  <Navigation className="-ml-1 mr-2 h-4 w-4" />
                )}
                Calculate Route
              </button>
              
              {error && (
                  <div className="p-3 bg-red-50 text-red-700 rounded-md flex items-start text-sm">
                      <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                      {error}
                  </div>
              )}
            </div>

            {/* Results Section */}
            {routeData && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-800 mb-3">Trip Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-sm">Total Distance</span>
                      <span className="font-medium">{routeData.distance.toFixed(1)} miles</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-slate-500 text-sm">Fuel Stops</span>
                       <span className="font-medium">{routeData.stops.length}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                      <span className="text-slate-800 font-medium">Est. Fuel Cost</span>
                      <div className="flex items-center text-green-600 font-bold text-lg">
                        <DollarSign className="w-4 h-4" />
                        <span>{routeData.totalCost.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Optimal Fuel Stops</h3>
                  <div className="space-y-3">
                    {routeData.stops.map((stop, idx) => (
                      <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3 hover:shadow-md transition shadow-sm flex flex-col relative overflow-hidden">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                        <div className="flex justify-between items-start mb-1">
                             <span className="font-semibold text-sm text-slate-900 line-clamp-1">{stop["Truckstop Name"]}</span>
                             <span className="text-xs font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">${stop["Retail Price"]}</span>
                        </div>
                        <div className="text-xs text-slate-500 mb-1">{stop.Address}, {stop.City}, {stop.State}</div>
                      </div>
                    ))}
                    {routeData.stops.length === 0 && (
                        <div className="text-center text-sm text-slate-500 italic p-2">
                            No refuel needed for this distance (Range: 500mi).
                        </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative h-full z-0">
           <MapContainer center={[39.8283, -98.5795]} zoom={4} style={{ height: "100%", width: "100%" }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {routeData && (
                <>
                    <Polyline 
                        positions={routeData.geometry.coordinates.map((c: number[]) => [c[1], c[0]])} 
                        color="#2563eb" 
                        weight={5} 
                        opacity={0.7} 
                    />
                    {/* Start Marker */}
                    <Marker position={[routeData.start.lat, routeData.start.lng]}>
                         <Popup>Start: {routeData.start.label}</Popup>
                    </Marker>
                    {/* End Marker */}
                     <Marker position={[routeData.end.lat, routeData.end.lng]}>
                         <Popup>Finish: {routeData.end.label}</Popup>
                    </Marker>
                    {/* Fuel Stops */}
                    {routeData.stops.map((stop, idx) => {
                        if (stop.lat && stop.lng) {
                            return (
                                <Marker key={idx} position={[stop.lat, stop.lng]} icon={fuelIcon}>
                                    <Popup>
                                        <div className="text-sm">
                                            <div className="font-bold">{stop["Truckstop Name"]}</div>
                                            <div>Price: ${stop["Retail Price"]}</div>
                                            <div className="text-xs text-gray-500">{stop.City}, {stop.State}</div>
                                        </div>
                                    </Popup>
                                </Marker>
                            );
                        }
                        return null;
                    })}
                     <SetMapBounds bounds={getBounds()} />
                </>
            )}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default App;