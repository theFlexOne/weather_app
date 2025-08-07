import type {
  GooglePollenAPIData,
  PollenTypeInfo,
} from "@/types/api/googleApi/googlePollen";
import type { PollenData, PollenTypeData } from "@/types/mainTypes";
import { rgbToHex } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
export default function usePollen(
  lat?: number,
  lon?: number,
  externalSignal?: AbortSignal
) {
  const isAborted = externalSignal?.aborted;
  const { data, isLoading, isError, error } =
    useQuery<GooglePollenAPIData | null>({
      queryKey: ["pollen", lat, lon],
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchPollen(lat, lon, signal),
      enabled: !!lat && !!lon && !isAborted,
    });

  return {
    pollen: data ? mapToPollenData(data) : null,
    isLoading,
    isError,
    error,
  };
}

async function fetchPollen(
  lat: number | undefined,
  lon: number | undefined,
  signal: AbortSignal,
  languageCode?: string
): Promise<GooglePollenAPIData | null> {
  if (!lat || !lon) {
    console.error("Missing latitude or longitude for pollen");
    return null;
  }

  const url = new URL(import.meta.env.VITE_GOOGLE_POLLEN_API_URL);
  url.searchParams.set("location.latitude", lat.toString());
  url.searchParams.set("location.longitude", lon.toString());
  url.searchParams.set("days", "1");
  url.searchParams.set("languageCode", languageCode || navigator.language);
  url.searchParams.set("pageSize", "1");
  url.searchParams.set("key", import.meta.env.VITE_GOOGLE_MAPS_API_KEY);

  const response = await axios.get(url.toString(), { signal });
  if (response.status !== 200) {
    throw new Error(
      `Failed to fetch weather data with status ${response.status}`
    );
  }
  return response.data;
}
function mapToPollenData(data: GooglePollenAPIData): PollenData {
  const grass = data.dailyInfo[0].pollenTypeInfo.find(
    (type) => type.code === "GRASS"
  )!;
  const tree = data.dailyInfo[0].pollenTypeInfo.find(
    (type) => type.code === "TREE"
  )!;
  const weed = data.dailyInfo[0].pollenTypeInfo.find(
    (type) => type.code === "WEED"
  )!;
  return {
    grass: mapToPollenTypeData(grass),
    tree: mapToPollenTypeData(tree),
    weed: mapToPollenTypeData(weed),
  };
}

function mapToPollenTypeData(data: PollenTypeInfo): PollenTypeData {
  return {
    value: data.indexInfo.value,
    category: data.indexInfo.category,
    description: data.indexInfo.indexDescription,
    color: rgbToHex(
      data.indexInfo.color.red,
      data.indexInfo.color.green,
      data.indexInfo.color.blue
    ),
  };
}
