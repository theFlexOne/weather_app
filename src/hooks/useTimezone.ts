import axios from "axios";
import type { TimeZoneData } from "../types/api/googleApi/googleTimeZone";
import { useQuery } from "@tanstack/react-query";
import type { LocationTime, UseQueryFetchOptions } from "@/types/mainTypes";

export default function useTimezone(lat: number, lon: number) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["timezone", lat, lon],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchTimezone({ lat, lon, signal }),
    enabled: !!lat && !!lon,
  });

  return { timezone: data, isLoading: isPending, isError, error };
}

async function fetchTimezone({
  lat,
  lon,
  signal,
}: UseQueryFetchOptions): Promise<LocationTime | null> {
  const url = new URL(import.meta.env.VITE_GOOGLE_TIME_ZONE_API_URL);
  url.searchParams.set("location", `${lat},${lon}`);
  url.searchParams.set("timestamp", Math.floor(Date.now() / 1000).toString());
  url.searchParams.set("key", import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  try {
    const response = await axios.get(url.toString(), { signal });
    if ((response.data as TimeZoneData).status !== "OK") {
      throw new Error("Failed to fetch time zone");
    }
    return {
      timezoneId: response.data.timezoneId,
      dstOffset: response.data.dstOffset,
    };
  } catch (error) {
    console.error("Error fetching time zone:", error);
    return null;
  }
}
