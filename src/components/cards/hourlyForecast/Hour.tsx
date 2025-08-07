import WeatherConditionIcon from "@/components/layout/WeatherConditionIcon";

type HourProps = {
  hour: string;
  temp: number;
  code: number;
  pop: number;
};

export default function Hour({ hour, temp, code, pop }: HourProps) {
  return (
    <div className="basis-1/6 flex flex-col gap-1 items-center odd:bg-frosty-800/10 even:bg-frosty-800/20">
      <div className="text-sm w-max">{hour}</div>
      <div className="w-16">
        <WeatherConditionIcon code={code} description={""} />
      </div>
      <div>{Math.round(temp)}</div>
      <div>{`${Math.round(pop)}%`}</div>
    </div>
  );
}
