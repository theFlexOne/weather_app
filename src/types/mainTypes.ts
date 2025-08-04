import type { Data as OneCallData, Weather } from "./api/openWeatherMapOneCall";

export type WeatherData = {
  overview: WeatherOverview | null;
};

export type WeatherOverview = {
  current: CurrentWeather;
  minutely: MinutelyWeather[];
  hourly: CurrentWeather[];
  daily: DailyWeather[];
  alerts: WeatherAlert[];
};

export type CurrentWeather = {
  dt: DateTime;
  sunrise?: DateTime;
  sunset?: DateTime;
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  dew_point: number;
  uvi: number;
  clouds: number;
  visibility: number;
  wind_speed: number;
  wind_deg: number;
  weather: Weather[];
  wind_gust?: number;
  pop?: number;
};
export type MinutelyWeather = Omit<OneCallData["minutely"], "dt"> & {
  dt: DateTime;
};
export type DailyWeather = {
  dt: DateTime;
  sunrise: DateTime;
  sunset: DateTime;
  moonrise: DateTime;
  moonset: DateTime;
  moon_phase: number;
  summary: string;
  temp: OneCallData["daily"][0]["temp"];
  feels_like: OneCallData["daily"][0]["feels_like"];
  pressure: number;
  humidity: number;
  dew_point: number;
  wind_speed: number;
  wind_deg: number;
  wind_gust: number;
  weather: OneCallData["daily"][0]["weather"];
  clouds: number;
  pop: number;
  uvi: number;
  rain?: number;
};
export type WeatherAlert = OneCallData["alerts"];

export type LocationData = {
  address: LocationAddress;
  coords: Coord;
  time?: LocationTime;
  ip?: string;
  timeZone?: string;
  systemOfMeasurement?: SystemOfMeasurement;
};

export type LocationAddress = {
  city: LocationAddressComponent;
  region: LocationAddressComponent;
  country: LocationAddressComponent;
};

export type LocationAddressComponent = {
  shortName: string;
  longName: string;
};

export type Coord = {
  lat: number;
  lon: number;
};

export type LocationTime = {
  timezone: string;
  utc_offset: string;
};

export type DateTime = {
  milli: number;
  dateLong: string;
  dateShort: string;
  time: string;
  dayLong: string;
  dayShort: string;
  dayPeriod: string;
  hour: string;
};

export type SystemOfMeasurement = "metric" | "imperial";

export type TemperatureUnit = {
  metric: "C";
  imperial: "F";
};

export type VelocityUnit = {
  metric: "m/s";
  imperial: "mph";
};

export type AlertSignal = {
  level: string;
  color: string;
  advice: string;
};

export type PollenData = {
  grass: PollenTypeData;
  tree: PollenTypeData;
  weed: PollenTypeData;
};

export type PollenTypeData = {
  value: number;
  category: string;
  description: string;
  color: HexColor;
};

export type HexColor = RegexMatchedString<"^#[0-9A-Fa-f]{6}$">;

type RegexMatchedString<Pattern extends string> = string & { __brand: Pattern };
