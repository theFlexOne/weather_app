import weatherConditions from "./data/weatherCodes.json";
import type { WeatherConditionImage } from "./types/miscTypes";

const WEATHER_CONDITIONS: WeatherConditionImage[] = weatherConditions;
export { WEATHER_CONDITIONS };

export const IMPERIAL_COUNTRIES = ["US", "LR", "MM"] as const;

export const TEMPERATURE_UNITS = {
  metric: {
    name: "celsius",
    symbol: "C",
  },
  imperial: {
    name: "fahrenheit",
    symbol: "F",
  },
} as const;

export const VELOCITY_UNITS = {
  metric: {
    name: "meters per second",
    symbol: "m/s",
  },
  imperial: {
    name: "miles per hour",
    symbol: "mph",
  },
} as const;
