import Card from "@/components/layout/Card";
import type { CurrentForecast } from "@/types/mainTypes";
import HourCards from "./HourCards";

export default function HourlyForecast({
  hourlyForecast,
}: {
  hourlyForecast: CurrentForecast[] | undefined;
}) {
  return (
    <Card className="self-start col-span-4 w-full p-4 flex flex-col gap-2">
      <h2 className="text-2xl font-medium">Hourly Forecast</h2>
      {hourlyForecast && <HourCards hourlyForecast={hourlyForecast} />}
    </Card>
  );
}
