import { useState, useCallback, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import useTimeZone from "./useTimeZone";
import type { LocationData } from "../types/mainTypes";
import type { GeneralLocationData } from "../types/miscTypes";
import type { GeocodingResult } from "../types/api/googleGeocode";
import {
  mapGeneralLocationDataToLocationData,
  mapGeocodingResultToLocationData,
} from "../utils";
import { IMPERIAL_COUNTRIES } from "../constants";

const GEOCODING_URL = import.meta.env.VITE_GOOGLE_GEOCODING_API_URL;

export default function useLocation(): {
  location: LocationData | null;
  setLocationByUserIp: () => Promise<void>;
  setLocationByAddress: (address: string) => Promise<void>;
} {
  const queryClient = useQueryClient();
  const [activeLocation, setActiveLocation] = useState<LocationData | null>(
    null
  );
  const { timeZone } = useTimeZone(
    activeLocation?.coords?.lat || 0,
    activeLocation?.coords?.lon || 0
  );

  function saveLocation(data: GeocodingResult | GeneralLocationData) {
    const locationData: LocationData = (data as GeocodingResult)
      .address_components
      ? mapGeocodingResultToLocationData(data as GeocodingResult)
      : mapGeneralLocationDataToLocationData(data as GeneralLocationData);

    localStorage.setItem("location", JSON.stringify(locationData));
    setActiveLocation(locationData);
  }

  const setLocationByUserIp = useCallback(async () => {
    const generalLocation = await queryClient.fetchQuery({
      queryKey: ["generalLocation"],
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchGeneralLocationData(signal),
    });
    saveLocation(generalLocation);
  }, [queryClient]);

  const setLocationByAddress = useCallback(
    async (address: string) => {
      const geocodingResults = await queryClient.fetchQuery({
        queryKey: ["geocoding", address],
        queryFn: ({ signal }: { signal: AbortSignal }) =>
          fetchGeocodingData(address, signal),
      });
      saveLocation(geocodingResults);
    },
    [queryClient]
  );

  const location: LocationData | null = activeLocation && {
    ...activeLocation,
    timeZone,
    systemOfMeasurement: IMPERIAL_COUNTRIES.includes(
      (activeLocation?.address?.country?.shortName ||
        "") as (typeof IMPERIAL_COUNTRIES)[0]
    )
      ? "imperial"
      : "metric",
  };

  useEffect(() => {
    const storedLocation = localStorage.getItem("location");
    if (storedLocation) {
      setActiveLocation(JSON.parse(storedLocation));
    }
  }, []);

  return {
    location,
    setLocationByUserIp,
    setLocationByAddress,
  };
}

async function fetchGeneralLocationData(
  signal: AbortSignal,
  ip?: string
): Promise<GeneralLocationData> {
  let url = import.meta.env.VITE_IPAPI_API_URL;
  url += ip ? `${ip}/json/` : "json/";
  const response = await axios.get(url, { signal });
  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch location data with status ${response.status}`
    );
  }
  return response.data;
}

async function fetchGeocodingData(
  address: string,
  signal: AbortSignal
): Promise<GeocodingResult> {
  const url = new URL(GEOCODING_URL);
  url.searchParams.set("address", address);
  url.searchParams.set("key", import.meta.env.VITE_GOOGLE_MAPS_API_KEY);
  const response = await axios.get(url.toString(), { signal });
  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch location data with status ${response.status}`
    );
  }
  return response.data.results.at(0);
}
