import DragScrollContainer from "@/components/layout/DragScrollContainer";
import type { CurrentForecast } from "@/types/mainTypes";
import { useRef } from "react";
import Hour from "./Hour";

type HourCardsProps = {
  hourlyForecast: CurrentForecast[];
};

export default function HourCards({ hourlyForecast }: HourCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <DragScrollContainer ref={containerRef} className="w-full flex">
      {hourlyForecast?.slice(1, 15).map((hour) => (
        <Hour
          key={hour.dt.milli}
          hour={hour.dt.hour}
          code={hour.weather[0].id}
          temp={hour.temp}
          pop={hour.pop || 0}
        />
      ))}
    </DragScrollContainer>
  );
}

function getContainerTotalInlinePadding(
  container: HTMLDivElement | null
): string {
  if (!container) return "0px";
  const pl = +getComputedStyle(container).paddingLeft.replace("px", "");
  const pr = +getComputedStyle(container).paddingRight.replace("px", "");
  return `${pl + pr}px`;
}
