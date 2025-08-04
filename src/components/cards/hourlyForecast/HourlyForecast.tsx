import Card from "@/components/layout/Card";
import type { CurrentWeather } from "@/types/mainTypes";
import Hour from "./Hour";
import DragScrollContainer from "@/components/layout/DragScrollContainer";

export default function HourlyForecast({
  hourlyForecast,
}: {
  hourlyForecast: CurrentWeather[] | undefined;
}) {
  return (
    <Card className="self-start col-span-4 w-full p-4 flex flex-col gap-2">
      <h2 className="text-2xl font-medium">Hourly Forecast</h2>
      <DragScrollContainer>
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
    </Card>
  );
}
