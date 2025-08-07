import type {
  Data as OneCallData,
  Weather,
} from "./api/openWeatherMap/openWeatherMapOneCall";

export type WeatherData = {
  overview: WeatherOverview | null;
};

export type WeatherOverview = {
  current: CurrentForecast;
  minutely: MinutelyForecast[];
  hourly: HourlyForecast;
  daily: DailyForecast[];
  alerts: WeatherAlert[];
};

export type HourlyForecast = CurrentForecast[];

export type CurrentForecast = {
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
export type MinutelyForecast = Omit<OneCallData["minutely"], "dt"> & {
  dt: DateTime;
};
export type DailyForecast = {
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
export type WeatherAlert = OneCallData["alerts"][0];

export type LocationData = {
  address: LocationAddress;
  coords: Coord;
  time: LocationTime;
  ip?: string;
  systemOfMeasurement: SystemOfMeasurement;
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
  timezoneId: string;
  dstOffset: number;
};

export type DateTime = {
  milli: number;
  dateLong: string;
  dateShort: string;
  time: string;
  dayLong: string;
  dayShort: string;
  dayPeriod?: string;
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

export type UseQueryFetchOptions = {
  signal: AbortSignal;
  [key: string]: unknown;
};

type RegexMatchedString<Pattern extends string> = string & { __brand: Pattern };
