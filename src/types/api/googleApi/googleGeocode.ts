// Google Geocoding API Types
export type GeocodingResult = {
  address_components: AddressComponent[];
  formatted_address: string;
  geometry: Geometry;
  place_id: string;
  plus_code: Pluscode;
  types: string[];
};

export type Pluscode = {
  compound_code: string;
  global_code: string;
};

export type Geometry = {
  location: Location;
  location_type: string;
  viewport: Viewport;
};

export type Viewport = {
  northeast: Location;
  southwest: Location;
};

export type Location = {
  lat: number;
  lng: number;
};

export type AddressComponent = {
  long_name: string;
  short_name: string;
  types: string[];
};
