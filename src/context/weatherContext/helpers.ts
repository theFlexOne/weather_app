import axios from "axios";
import type { Data as OneCallData } from "../../types/api/openWeatherMapOneCall";
import type {
  TemperatureUnitType,
  WeatherOverview,
} from "../../types/mainTypes";
import { buildLocalDateTime } from "../../utils";

export async function fetchOneCallWeatherData(
  lat: number,
  lon: number,
  units: TemperatureUnitType,
  signal: AbortSignal
): Promise<OneCallData | null> {
  if (!lat || !lon) {
    console.error("Missing latitude or longitude");
    return null;
  }
  const url = new URL(import.meta.env.VITE_OPEN_WEATHER_MAP_API_ONE_CALL_URL);
  url.searchParams.set("lat", lat.toString());
  url.searchParams.set("lon", lon.toString());
  url.searchParams.set("appid", import.meta.env.VITE_OPEN_WEATHER_API_KEY);
  url.searchParams.set("units", units);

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
  timeZone: string
): WeatherOverview {
  const overview: Record<string, unknown> | null = data;
  if (overview && data) {
    (overview.current as Record<string, unknown>).dt = buildLocalDateTime(
      timeZone,
      data.current.dt
    );
    (overview.daily as Record<string, unknown>[]).forEach(
      (day: Record<string, unknown>) => {
        day.dt = buildLocalDateTime(timeZone, day.dt as number);
      }
    );
    (overview.hourly as Record<string, unknown>[]).forEach((hour) => {
      hour.dt = buildLocalDateTime(timeZone, hour.dt as number);
    });
    (overview.minutely as Record<string, unknown>[]).forEach((minute) => {
      minute.dt = buildLocalDateTime(timeZone, minute.dt as number);
    });
  }
  return overview as WeatherOverview;
}
