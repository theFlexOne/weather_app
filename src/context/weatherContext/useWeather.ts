import { useContext } from "react";
import WeatherContext, { type WeatherContextType } from "./WeatherContext";

export default function useWeather(): WeatherContextType {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error("useWeather must be used within a WeatherProvider");
  return ctx;
}
