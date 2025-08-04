import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import usePollen from "./usePollen";
import type { PollenData } from "@/types/mainTypes";
import type { OpenWeatherMapAirPolution } from "@/types/api/openWeatherMapAirPolution";

export default function useAirQuality(
  lat?: number,
  lon?: number
): {
  airQualityIndex: number;
  pollen: PollenData | null;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
} {
  const { pollen } = usePollen(lat, lon);
  const { data, isPending, isError, error } =
    useQuery<OpenWeatherMapAirPolution>({
      queryKey: ["airQuality", lat, lon],
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchAirQuality(lat, lon, signal),
      enabled: !!lat && !!lon,
    });

  return {
    airQualityIndex: data ? data.list[0].main.aqi : 0,
    pollen,
    isLoading: isPending,
    isError,
    error,
  };
}

async function fetchAirQuality(
  lat: number | undefined,
  lon: number | undefined,
  signal: AbortSignal
) {
  if (!lat || !lon) {
    return;
  }
  const url = new URL(
    import.meta.env.VITE_OPEN_WEATHER_MAP_API_AIR_POLUTION_URL
  );
  url.searchParams.set("lat", lat.toString());
  url.searchParams.set("lon", lon.toString());
  url.searchParams.set("appid", import.meta.env.VITE_OPEN_WEATHER_API_KEY);
  const response = await axios.get(url.toString(), { signal });
  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch weather data with status ${response.status}`
    );
  }
  return response.data;
}
