export type OpenWeatherMapAirPolution = {
  coord: Coord;
  list: List[];
};

type List = {
  main: Main;
  components: Components;
  dt: number;
};

type Components = {
  co: number;
  no: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  nh3: number;
};

type Main = {
  aqi: number;
};

type Coord = {
  lon: number;
  lat: number;
};
