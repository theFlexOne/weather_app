import { useState, useCallback, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import useTimezone from "./useTimezone";
import type {
  Coord,
  LocationAddress,
  LocationData,
  LocationTime,
  SystemOfMeasurement,
} from "../types/mainTypes";
import type { GeneralLocationData } from "../types/miscTypes";
import type { GeocodingResult } from "../types/api/googleApi/googleGeocode";
import {
  mapGeneralLocationDataToLocationData,
  mapGeocodingResultToLocationData,
} from "../utils";
import { IMPERIAL_COUNTRIES } from "../constants";

const GEOCODING_URL = import.meta.env.VITE_GOOGLE_GEOCODING_API_URL;

export default function useLocation(): UseLocationReturn {
  const queryClient = useQueryClient();

  const [activeLocation, setActiveLocation] =
    useState<Partial<LocationData> | null>(null);

  const { timezone } = useTimezone(
    activeLocation?.coords?.lat || 0,
    activeLocation?.coords?.lon || 0
  );

  function updateLocation(locationData: Partial<LocationData>) {
    localStorage.setItem("location", JSON.stringify(locationData));
    setActiveLocation(locationData);
  }

  const setLocationByUserIp = useCallback(async () => {
    const generalLocationData = await queryClient.fetchQuery({
      queryKey: ["generalLocation"],
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchGeneralLocationData(signal),
      staleTime: 1000 * 60 * 10,
    });
    const locationData = buildLocationDataFromApiResponse(generalLocationData);
    updateLocation(locationData);
  }, [queryClient]);

  const setLocationByAddress = useCallback(
    async (address: string) => {
      const geocodingResults = await queryClient.fetchQuery({
        queryKey: ["geocoding", address],
        queryFn: ({ signal }: { signal: AbortSignal }) =>
          fetchGeocodingData(address, signal),
      });
      const locationData = buildLocationDataFromApiResponse(geocodingResults);
      console.log("locationData", locationData);

      updateLocation(locationData);
    },
    [queryClient]
  );

  const location: LocationData | null =
    (activeLocation &&
      timezone &&
      buildFinalLocationFromData(activeLocation, timezone)) ??
    null;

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

function buildLocationDataFromApiResponse(
  apiData: GeocodingResult | GeneralLocationData
): {
  address: LocationAddress;
  coords: Coord;
  ip?: string;
} {
  let data: {
    address: LocationAddress;
    coords: Coord;
    ip?: string;
  };

  if ((apiData as GeocodingResult).address_components) {
    data = mapGeocodingResultToLocationData(apiData as GeocodingResult);
  } else {
    data = mapGeneralLocationDataToLocationData(apiData as GeneralLocationData);
  }
  return data;
}
function buildFinalLocationFromData(
  activeLocation: Partial<LocationData>,
  timezone: LocationTime
): LocationData | null {
  return {
    address: activeLocation.address!,
    coords: activeLocation.coords!,
    time: timezone,
    ip: activeLocation?.ip,
    systemOfMeasurement: getSystemOfMeasurement(activeLocation?.address),
  };
}
function getSystemOfMeasurement(
  address: LocationAddress | undefined
): SystemOfMeasurement {
  return IMPERIAL_COUNTRIES.includes(
    (address?.country?.shortName || "") as (typeof IMPERIAL_COUNTRIES)[0]
  )
    ? "imperial"
    : "metric";
}

type UseLocationReturn = {
  location: LocationData | null;
  setLocationByUserIp: () => Promise<void>;
  setLocationByAddress: (address: string) => Promise<void>;
};
