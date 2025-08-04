import axios from "axios";
import type { TimeZoneData } from "../types/api/googleTimeZone";
import { useQuery } from "@tanstack/react-query";

export default function useTimeZone(lat: number, lon: number) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["timeZone", lat, lon],
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      fetchTimeZone(lat, lon, signal),
    enabled: !!lat && !!lon,
  });

  return { timeZone: data, isLoading: isPending, isError, error };
}

async function fetchTimeZone(
  lat: number,
  lon: number,
  signal: AbortSignal
): Promise<string | undefined> {
  const url = new URL(import.meta.env.VITE_GOOGLE_TIME_ZONE_API_URL);
  url.searchParams.set("location", `${lat},${lon}`);
  url.searchParams.set("timestamp", Math.floor(Date.now() / 1000).toString());
  url.searchParams.set("key", import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  try {
    const response = await axios.get(url.toString(), { signal });
    if ((response.data as TimeZoneData).status !== "OK") {
      throw new Error("Failed to fetch time zone");
    }
    return response.data.timeZoneId;
  } catch (error) {
    console.error("Error fetching time zone:", error);
    return;
  }
}
