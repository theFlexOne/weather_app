import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { GeneralLocationData } from "@/types/miscTypes";
import type {
  DateTime,
  LocationAddress,
  LocationAddressComponent,
  LocationData,
  AlertSignal,
  HexColor,
} from "@/types/mainTypes";
import type {
  AddressComponent,
  GeocodingResult,
} from "@/types/api/googleGeocode";
import { WEATHER_CONDITIONS } from "@/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function mapGeneralLocationDataToLocationData(
  data: GeneralLocationData
): LocationData {
  return {
    address: buildAddressFromGeneralLocationData(data),
    coords: {
      lat: data.latitude,
      lon: data.longitude,
    },
    ip: data.ip,
  };
}

export function mapGeocodingResultToLocationData(
  data: GeocodingResult
): LocationData {
  return {
    address: buildAddressFromGeocodingResults(data),
    coords: {
      lat: data.geometry.location.lat,
      lon: data.geometry.location.lng,
    },
  };
}

export function buildWeatherIconImgSrc(code: number, isDay?: boolean): string {
  const weatherCondition = WEATHER_CONDITIONS.find(
    (condition) => condition.code === code
  );
  if (!weatherCondition) {
    console.error(
      "Weather condition not found. Weather icon could not be loaded."
    );
    return "";
  }
  const fnSuffix = weatherCondition.dayNight ? (isDay ? "-day" : "-night") : "";
  return `/icons/weatherConditionIcons/${weatherCondition.svgPath}${fnSuffix}.svg`;
}

export function buildLocalDateTime(timeZone: string, milli?: number): DateTime {
  if (milli) {
    while (milli.toString().length < 13) milli *= 10;
  }
  const dt = milli ? new Date(milli) : new Date();
  return {
    milli: dt.getTime(),
    dateLong: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      dateStyle: "full",
    }).format(dt),
    dateShort: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      dateStyle: "short",
    }).format(dt),
    time: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      timeStyle: "short",
    }).format(dt),
    dayLong: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      weekday: "long",
    }).format(dt),
    dayShort: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      weekday: "short",
    }).format(dt),
    dayPeriod:
      new Intl.DateTimeFormat(navigator.language, {
        timeZone,
        hourCycle: "h23",
        hour: "numeric",
        minute: "numeric",
      })
        .formatToParts(dt)
        .find((part) => part.type === "dayPeriod")?.value || "",
    hour: new Intl.DateTimeFormat(navigator.language, {
      timeZone,
      hour: "numeric",
      hour12: true,
    }).format(dt),
  };
}

export function formatTemp(temp: number): string {
  return Math.round(temp).toString();
}

export function interpretUVIndex(index: number): AlertSignal {
  if (index < 0.5) {
    return {
      level: "None",
      color: "#999999",
      advice: "No sun protection needed.",
    };
  } else if (index < 3) {
    return {
      level: "Low",
      color: "#4CAF50", // green
      advice: "Safe. Minimal protection required.",
    };
  } else if (index < 6) {
    return {
      level: "Moderate",
      color: "#FFEB3B", // yellow
      advice: "Use SPF if outside for long.",
    };
  } else if (index < 8) {
    return {
      level: "High",
      color: "#FF9800", // orange
      advice: "Use SPF 30+, seek shade midday.",
    };
  } else if (index < 11) {
    return {
      level: "Very High",
      color: "#F44336", // red
      advice: "SPF 30+, hat & sunglasses. Avoid midday sun.",
    };
  } else {
    return {
      level: "Extreme",
      color: "#9C27B0", // purple
      advice: "Stay indoors if possible. Unprotected skin burns fast.",
    };
  }
}

export function interperetAQI(aqi: number | null) {
  switch (aqi) {
    case 1:
      return {
        level: "Good",
        color: "#4CAF50", // green
        advice: "Air quality is good.",
      };
    case 2:
      return {
        level: "Fair",
        color: "#FFEB3B", // yellow
        advice: "Air quality is fair.",
      };
    case 3:
      return {
        level: "Moderate",
        color: "#FF9800", // orange
        advice: "Air quality is moderate.",
      };
    case 4:
      return {
        level: "Poor",
        color: "#F44336", // red
        advice: "Air quality is poor.",
      };
    case 5:
      return {
        level: "Very Poor",
        color: "#9C27B0", // purple
        advice: "Air quality is very poor.",
      };
  }
}

export function degToCompass(deg: number): string {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
}

export function rgbToHex(
  r: number = 0,
  g: number = 0,
  b: number = 0
): HexColor {
  const clamp = (value: number) => Math.max(0, Math.min(255, value));
  const toHex = (value: number) => clamp(value).toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}` as HexColor;
}

function buildAddressFromGeocodingResults(
  data: GeocodingResult
): LocationAddress {
  return {
    city: findCityName(data.address_components),
    region: findRegionName(data.address_components),
    country: findCountryComponent(data.address_components),
  };
}

function buildAddressFromGeneralLocationData(
  data: GeneralLocationData
): LocationAddress {
  return {
    city: {
      shortName: data.city,
      longName: data.city,
    },
    region: {
      shortName: data.region_code,
      longName: data.region,
    },
    country: {
      shortName: data.country_code,
      longName: data.country,
    },
  };
}

function findCityName(
  components: AddressComponent[]
): LocationAddressComponent {
  const component = components.find(
    (component) =>
      component.types.includes("sublocality") ||
      component.types.includes("locality")
  );
  return {
    shortName: component?.short_name || "",
    longName: component?.long_name || "",
  };
}

function findRegionName(
  components: AddressComponent[]
): LocationAddressComponent {
  const component = components.find((component) =>
    component.types.includes("administrative_area_level_1")
  );
  return {
    shortName: component?.short_name || "",
    longName: component?.long_name || "",
  };
}

function findCountryComponent(
  components: AddressComponent[]
): LocationAddressComponent {
  const component = components.find((component) =>
    component.types.includes("country")
  );
  return {
    shortName: component?.short_name || "",
    longName: component?.long_name || "",
  };
}
