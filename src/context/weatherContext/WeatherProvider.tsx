import useAirQuality from "@/hooks/useAirQuality";
import useLocation from "@/hooks/useLocation";
import type { UseQueryFetchOptions, WeatherOverview } from "@/types/mainTypes";
import { useState, useEffect } from "react";
import { fetchOneCallWeatherData, formatOneCallWeatherData } from "./helpers";
import WeatherContext from "./WeatherContext";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import type { Data as ForecastData } from "@/types/api/openWeatherMap";

export default function WeatherProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { location, setLocationByUserIp, setLocationByAddress } = useLocation();
  const [weather, setWeather] = useState<WeatherOverview | null>(null);
  const queryClient = useQueryClient();
  const [abortController, setAbortController] =
    useState<AbortController | null>(null);
  const { airQualityIndex, pollen } = useAirQuality(
    location?.coords?.lat,
    location?.coords?.lon,
    abortController?.signal
  );

  useEffect(() => {
    if (!location?.time.timezoneId) return;

    const controller = new AbortController();
    setAbortController(controller);
    fetchCurrentWeatherForecast(queryClient, {
      lat: location.coords.lat,
      lon: location.coords.lon,
      units: location.systemOfMeasurement || "metric",
      signal: controller.signal,
    });
    fetchCurrentWeatherForecast(queryClient, {
      lat: location.coords.lat,
      lon: location.coords.lon,
      units: location.systemOfMeasurement || "metric",
      signal: controller.signal,
    }).then((data) => {
      if (!data) return;
      const weatherData = formatOneCallWeatherData(
        data,
        location.time.timezoneId!
      );
      setWeather(weatherData);
    });

    return () => controller.abort();
  }, [
    location?.time.timezoneId,
    location?.coords?.lat,
    location?.coords?.lon,
    location?.systemOfMeasurement,
    queryClient,
  ]);

  function refreshWeather() {
    if (!location?.time.timezoneId) return;
    setWeather(null);
    abortController?.abort();
    const controller = new AbortController();
    setAbortController(controller);
    fetchCurrentWeatherForecast(queryClient, {
      lat: location.coords.lat,
      lon: location.coords.lon,
      units: location.systemOfMeasurement || "metric",
      signal: controller.signal,
    }).then((data) => {
      if (!data) return;
      const weatherData = formatOneCallWeatherData(
        data,
        location.time.timezoneId!
      );
      setWeather(weatherData);
    });
  }

  return (
    <WeatherContext.Provider
      value={{
        weather,
        location,
        airQualityIndex,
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
function fetchCurrentWeatherForecast(
  queryClient: QueryClient,
  options: UseQueryFetchOptions
): Promise<ForecastData | null> {
  return queryClient.fetchQuery({
    queryKey: ["forecast"],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchOneCallWeatherData({ ...options, signal }),
    staleTime: 1000 * 60 * 10,
  });
}
