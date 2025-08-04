import { useEffect, useState } from "react";
import WeatherContext from "./WeatherContext";
import type { WeatherOverview } from "../../types/mainTypes";
import useLocation from "../../hooks/useLocation";
import { fetchOneCallWeatherData, formatOneCallWeatherData } from "./helpers";
import useAirQuality from "@/hooks/useAirQuality";

export default function WeatherProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { location, setLocationByUserIp, setLocationByAddress } = useLocation();
  const { airQualityIndex, pollen } = useAirQuality(
    location?.coords?.lat,
    location?.coords?.lon
  );
  const [weather, setWeather] = useState<WeatherOverview | null>(null);

  function refreshWeather() {
    if (!location?.timeZone) return;
    setWeather(null);
    const controller = new AbortController();
    fetchOneCallWeatherData(
      location.coords.lat,
      location.coords.lon,
      location.systemOfMeasurement || "metric",
      controller.signal
    ).then((data) => {
      if (!data) return;
      const weatherData = formatOneCallWeatherData(data, location.timeZone!);
      setWeather(weatherData);
    });
  }

  useEffect(() => {
    if (!location?.timeZone) return;
    const controller = new AbortController();

    fetchOneCallWeatherData(
      location.coords.lat,
      location.coords.lon,
      location.systemOfMeasurement || "metric",
      controller.signal
    ).then((data) => {
      if (!data) return;
      const weatherData = formatOneCallWeatherData(data, location.timeZone!);
      setWeather(weatherData);
    });

    return () => controller.abort();
  }, [
    location?.timeZone,
    location?.coords?.lat,
    location?.coords?.lon,
    location?.systemOfMeasurement,
  ]);

  return (
    <WeatherContext.Provider
      value={{
        weather,
        location,
        airQualityIndex: airQualityIndex,
        pollen,
        setLocationByUserIp,
        setLocationByAddress,
        refreshWeather,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
