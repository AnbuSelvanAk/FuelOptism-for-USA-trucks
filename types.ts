export interface FuelStop {
  "OPIS Truckstop ID": number;
  "Truckstop Name": string;
  "Address": string;
  "City": string;
  "State": string;
  "Rack ID": number;
  "Retail Price": number;
  lat?: number; // Augmented for the demo
  lng?: number; // Augmented for the demo
}

export interface Location {
  lat: number;
  lng: number;
  label: string;
}

export interface RouteSegment {
  distance: number; // in meters
  duration: number;
  geometry: string; // polyline
}

export interface RouteResult {
  geometry: any; // GeoJSON
  distance: number; // miles
  stops: FuelStop[];
  totalCost: number;
  start: Location;
  end: Location;
}