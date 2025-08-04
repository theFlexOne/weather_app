import WeatherConditionIcon from "@/components/layout/WeatherConditionIcon";
import { formatTemp } from "@/utils";

export default function Hour({
  hour,
  temp,
  code,
  pop,
}: {
  hour: string;
  temp: number;
  code: number;
  pop: number;
}) {
  return (
    <div className="flex flex-col items-center gap-1 w-max bg-frosty-800/10">
      <div className="text-sm w-max">{hour}</div>
      <div className="w-16">
        <WeatherConditionIcon code={code} description={""} />
      </div>
      <div>{formatTemp(temp)}</div>
      <div>{`${Math.round(pop)}%`}</div>
    </div>
  );
}
