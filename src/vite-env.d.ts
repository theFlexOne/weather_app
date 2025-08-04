/// <reference types="./vite-env-override.d.ts" />
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPEN_WEATHER_API_KEY: string;
  readonly VITE_OPEN_WEATHER_MAP_API_ONE_CALL_URL: string;
  readonly VITE_OPEN_WEATHER_MAP_API_3_HOUR_FORECAST_URL: string;
  readonly VITE_OPEN_WEATHER_MAP_API_AIR_POLUTION_URL: string;
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  readonly VITE_GOOGLE_TIME_ZONE_API_URL: string;
  readonly VITE_GOOGLE_POLLEN_API_URL: string;
  readonly VITE_GROK_API_KEY: string;
  readonly VITE_GROK_API_URL: string;
  readonly VITE_GOOGLE_GEOCODING_API_URL: string;
  readonly VITE_IPAPI_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
