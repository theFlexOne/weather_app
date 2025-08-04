import { createContext } from "react";
import type {
  LocationData,
  PollenData,
  WeatherOverview,
} from "../../types/mainTypes";

export type WeatherContextType = {
  weather: WeatherOverview | null;
  location: LocationData | null;
  airQualityIndex: number;
  pollen: PollenData | null;
  setLocationByUserIp: () => Promise<void>;
  setLocationByAddress: (address: string) => Promise<void>;
  refreshWeather: () => void;
};

const WeatherContext = createContext<WeatherContextType | null>(null);

export default WeatherContext;
