import axios from "axios";
import type { Data as OneCallData } from "../../types/api/openWeatherMap/openWeatherMapOneCall";
import type {
  UseQueryFetchOptions,
  WeatherOverview,
} from "../../types/mainTypes";
import { buildLocalDateTime } from "../../utils";
import type { TemperatureUnitType } from "@/types/api/openWeatherMap";

export async function fetchOneCallWeatherData({
  lat,
  lon,
  signal,
  units = "imperial",
}: UseQueryFetchOptions): Promise<OneCallData | null> {
  if (!lat || !lon) {
    console.error("Missing latitude or longitude");
    return null;
  }
  const url = new URL(import.meta.env.VITE_OPEN_WEATHER_MAP_API_ONE_CALL_URL);
  url.searchParams.set("lat", lat.toString());
  url.searchParams.set("lon", lon.toString());
  url.searchParams.set("appid", import.meta.env.VITE_OPEN_WEATHER_API_KEY);
  url.searchParams.set("units", units as TemperatureUnitType);

  const response = await axios.get(url.toString(), { signal });
  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch weather data with status ${response.status}`
    );
  }
  return response.data;
}

export function formatOneCallWeatherData(
  data: OneCallData,
  timezone: string
): WeatherOverview {
  const overview: Record<string, unknown> | null = data;
  if (overview && data) {
    (overview.current as Record<string, unknown>).dt = buildLocalDateTime(
      timezone,
      data.current.dt
    );
    (overview.daily as Record<string, unknown>[]).forEach(
      (day: Record<string, unknown>) => {
        day.dt = buildLocalDateTime(timezone, day.dt as number);
      }
    );
    (overview.hourly as Record<string, unknown>[]).forEach((hour) => {
      hour.dt = buildLocalDateTime(timezone, hour.dt as number);
    });
    (overview.minutely as Record<string, unknown>[]).forEach((minute) => {
      minute.dt = buildLocalDateTime(timezone, minute.dt as number);
    });
  }
  return overview as WeatherOverview;
}
