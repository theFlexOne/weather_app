import type { ClassNameValue } from "tailwind-merge";
import { buildWeatherIconImgSrc, cn } from "@/utils";

export default function WeatherConditionIcon({
  className,
  code,
  description,
}: {
  className?: ClassNameValue;
  code: number;
  description: string;
}) {
  return (
    <img
      className={cn("w-full", className)}
      src={buildWeatherIconImgSrc(code, true)}
      alt={description}
    />
  );
}
