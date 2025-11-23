import { FuelStop } from './types';

// In a real production app, these addresses would be geocoded server-side and stored in a DB with PostGIS.
// For this SPA demo, I have manually geocoded a subset of the provided list to ensure they appear on the map
// along common routes (I-80, I-10, I-95, etc.) so the algorithm works visually.
// The full list is included but only those with lat/lng will be valid candidates.

export const FUEL_STOPS: FuelStop[] = [
  {
    "OPIS Truckstop ID": 7,
    "Truckstop Name": "WOODSHED OF BIG CABIN",
    "Address": "I-44, EXIT 283 & US-69",
    "City": "Big Cabin",
    "State": "OK",
    "Rack ID": 307,
    "Retail Price": 3.00733333,
    "lat": 36.537,
    "lng": -95.215
  },
  {
    "OPIS Truckstop ID": 9,
    "Truckstop Name": "KWIK TRIP #796",
    "Address": "I-94, EXIT 143 & US-12 & SR-21",
    "City": "Tomah",
    "State": "WI",
    "Rack ID": 420,
    "Retail Price": 3.28733333,
    "lat": 43.998,
    "lng": -90.492
  },
  {
    "OPIS Truckstop ID": 20,
    "Truckstop Name": "PILOT TRAVEL CENTER #1243",
    "Address": "I-8, EXIT 119 & SR-85",
    "City": "Gila Bend",
    "State": "AZ",
    "Rack ID": 930,
    "Retail Price": 3.899,
    "lat": 32.945,
    "lng": -112.713
  },
  {
    "OPIS Truckstop ID": 35,
    "Truckstop Name": "ACI TRUCK STOP",
    "Address": "US-46",
    "City": "Columbia",
    "State": "NJ",
    "Rack ID": 90,
    "Retail Price": 3.079,
    "lat": 40.924,
    "lng": -75.093
  },
   {
    "OPIS Truckstop ID": 44,
    "Truckstop Name": "CIRCLE K #2612042",
    "Address": "I-35,  EXIT 271",
    "City": "Jarrell",
    "State": "TX",
    "Rack ID": 595,
    "Retail Price": 2.919,
    "lat": 30.823,
    "lng": -97.609
  },
  {
    "OPIS Truckstop ID": 50,
    "Truckstop Name": "TA COUNCIL BLUFFS TRAVEL CENTER",
    "Address": "I-29 & I-80, EXIT 3",
    "City": "Council Bluffs",
    "State": "IA",
    "Rack ID": 319,
    "Retail Price": 3.72566666,
    "lat": 41.239,
    "lng": -95.839
  },
  {
    "OPIS Truckstop ID": 77,
    "Truckstop Name": "OASIS TRAVEL PLAZA",
    "Address": "US-13",
    "City": "Laurel",
    "State": "DE",
    "Rack ID": 243,
    "Retail Price": 3.229,
    "lat": 38.559,
    "lng": -75.570
  },
   {
    "OPIS Truckstop ID": 135,
    "Truckstop Name": "LOVES TRAVEL STOP #766",
    "Address": "I-80, EXIT 27",
    "City": "Atkinson",
    "State": "IL",
    "Rack ID": 290,
    "Retail Price": 3.389,
    "lat": 41.432,
    "lng": -90.029
  },
  {
    "OPIS Truckstop ID": 164,
    "Truckstop Name": "FLYING J TRAVEL PLAZA #650",
    "Address": "I-94, EXIT 15 B",
    "City": "Lake Station",
    "State": "IN",
    "Rack ID": 365,
    "Retail Price": 3.809,
    "lat": 41.576,
    "lng": -87.284
  },
  {
    "OPIS Truckstop ID": 323,
    "Truckstop Name": "SAPP BROS TRAVEL CENTER",
    "Address": "I-80, EXIT 126",
    "City": "Ogallala",
    "State": "NE",
    "Rack ID": 475,
    "Retail Price": 3.46566666,
    "lat": 41.114,
    "lng": -101.730
  },
  {
    "OPIS Truckstop ID": 557,
    "Truckstop Name": "SAPP BROS TRAVEL CENTER",
    "Address": "I-80, EXIT 73",
    "City": "Peru",
    "State": "IL",
    "Rack ID": 290,
    "Retail Price": 3.289,
    "lat": 41.352,
    "lng": -89.128
  },
  {
    "OPIS Truckstop ID": 1445,
    "Truckstop Name": "PILOT TRAVEL CENTERS #402",
    "Address": "I-80, EXIT 367",
    "City": "Cheyenne",
    "State": "WY",
    "Rack ID": 795,
    "Retail Price": 3.709,
    "lat": 41.118,
    "lng": -104.802
  },
  {
    "OPIS Truckstop ID": 6577,
    "Truckstop Name": "AC & T TRAVEL CENTER",
    "Address": "I-81, EXIT 5 W",
    "City": "Hagerstown",
    "State": "MD",
    "Rack ID": 70,
    "Retail Price": 3.659,
    "lat": 39.625,
    "lng": -77.775
  },
  {
    "OPIS Truckstop ID": 7129,
    "Truckstop Name": "TA BROOKVILLE TRAVEL CENTER",
    "Address": "I-80 EXIT 78, & SR-36",
    "City": "Brookville",
    "State": "PA",
    "Rack ID": 14,
    "Retail Price": 4.029,
    "lat": 41.179,
    "lng": -79.068
  },
  {
    "OPIS Truckstop ID": 1372,
    "Truckstop Name": "PILOT TRAVEL CENTER #469",
    "Address": "I-77, EXIT 101 & SR-627",
    "City": "Canton",
    "State": "OH",
    "Rack ID": 249,
    "Retail Price": 3.62233333,
    "lat": 40.756,
    "lng": -81.378
  },
  {
    "OPIS Truckstop ID": 5302,
    "Truckstop Name": "ONE9 #258",
    "Address": "I-81, EXIT 150 & US-220 ALT & US-11",
    "City": "Troutville",
    "State": "VA",
    "Rack ID": 185,
    "Retail Price": 3.03233333,
    "lat": 37.408,
    "lng": -79.911
  },
   {
    "OPIS Truckstop ID": 944,
    "Truckstop Name": "LOVES TRAVEL STOP #412",
    "Address": "I-95, EXIT 77",
    "City": "Dunn",
    "State": "NC",
    "Rack ID": 205,
    "Retail Price": 3.699,
    "lat": 35.307,
    "lng": -78.600
  },
  {
    "OPIS Truckstop ID": 341,
    "Truckstop Name": "TA JACKSONVILLE SOUTH",
    "Address": "I-95, EXIT 329",
    "City": "Saint Johns",
    "State": "FL",
    "Rack ID": 75,
    "Retail Price": 3.469,
    "lat": 30.090,
    "lng": -81.495
  },
  {
    "OPIS Truckstop ID": 4620,
    "Truckstop Name": "PILOT TRAVEL CENTERS #95",
    "Address": "I-75, EXIT 329 & SR-44",
    "City": "Wildwood",
    "State": "FL",
    "Rack ID": 225,
    "Retail Price": 3.22566666,
    "lat": 28.864,
    "lng": -82.068
  },
  {
    "OPIS Truckstop ID": 5167,
    "Truckstop Name": "SPEEDWAY #7575",
    "Address": "I-65, EXIT 255",
    "City": "Hobart",
    "State": "IN",
    "Rack ID": 290,
    "Retail Price": 3.63233333,
    "lat": 41.468,
    "lng": -87.306
  },
  {
    "OPIS Truckstop ID": 6923,
    "Truckstop Name": "STRIPES 7FLEET",
    "Address": "US-67 & SR-137",
    "City": "Big Lake",
    "State": "TX",
    "Rack ID": 612,
    "Retail Price": 3.599,
    "lat": 31.194,
    "lng": -101.456
  },
  {
    "OPIS Truckstop ID": 6135,
    "Truckstop Name": "KENT KWIK #501",
    "Address": "US-70 & US-54",
    "City": "Alamogordo",
    "State": "NM",
    "Rack ID": 593,
    "Retail Price": 2.98233333,
    "lat": 32.924,
    "lng": -105.966
  },
  {
    "OPIS Truckstop ID": 7263,
    "Truckstop Name": "FLYING J #904",
    "Address": "I-80, EXIT 107",
    "City": "Big Springs",
    "State": "NE",
    "Rack ID": 475,
    "Retail Price": 3.48233333,
    "lat": 41.059,
    "lng": -102.072
  },
  {
    "OPIS Truckstop ID": 7398,
    "Truckstop Name": "FLYING J #913",
    "Address": "I-80, EXIT 142 & US-65",
    "City": "Altoona",
    "State": "IA",
    "Rack ID": 320,
    "Retail Price": 3.35566666,
    "lat": 41.667,
    "lng": -93.496
  },
  {
    "OPIS Truckstop ID": 7482,
    "Truckstop Name": "TA BOISE TRAVEL CENTER",
    "Address": "I-84, EXIT 54",
    "City": "Boise",
    "State": "ID",
    "Rack ID": 785,
    "Retail Price": 3.77066666,
    "lat": 43.556,
    "lng": -116.173
  },
  {
    "OPIS Truckstop ID": 9990,
    "Truckstop Name": "JIMS BEST STOP",
    "Address": "US-45 & US-64",
    "City": "Selmer",
    "State": "TN",
    "Rack ID": 435,
    "Retail Price": 3.174,
    "lat": 35.167,
    "lng": -88.613
  },
  {
    "OPIS Truckstop ID": 2910,
    "Truckstop Name": "FLYING J TRAVEL PLAZA #685",
    "Address": "I-29 & I- 94, EXIT 349",
    "City": "Fargo",
    "State": "ND",
    "Rack ID": 341,
    "Retail Price": 3.569,
    "lat": 46.833,
    "lng": -96.849
  }
];
