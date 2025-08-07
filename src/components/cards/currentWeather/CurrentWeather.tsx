import type {
  LocationAddress,
  WeatherOverview,
  SystemOfMeasurement,
  PollenData,
} from "@/types/mainTypes";
import { cn, interperetAQI, interpretUVIndex } from "@/utils";
import Card from "@/components/layout/Card";
import WeatherConditionIcon from "@/components/layout/WeatherConditionIcon";
import Skeleton from "@/components/misc/Skeleton";
import Wind from "@/components/weatherIcons/Wind";
import { TEMPERATURE_UNITS, VELOCITY_UNITS } from "@/constants";
import CompassArrow from "@/components/weatherIcons/CompassArrow";
import DewPoint from "@/components/weatherIcons/DewPoint";
import type { ClassNameValue } from "tailwind-merge";
import UVIndex from "@/components/weatherIcons/UVIndex";
import CloudCover from "@/components/weatherIcons/CloudCover";
import Humidity from "@/components/weatherIcons/Humidity";
import AirQuality from "@/components/weatherIcons/AirQuality";
import Alert from "@/components/weatherIcons/Alert";

export default function CurrentWeather({
  locationAddress,
  weather,
  aqi,
  pollen,
  summary,
  refreshWeather,
  unitType = "imperial",
}: CurrentWeatherProps) {
  const tempUnit = TEMPERATURE_UNITS[unitType];
  const windUnit = VELOCITY_UNITS[unitType];
  const uvIndex = interpretUVIndex(weather?.current.uvi || 0);

  const airQuality = interperetAQI(aqi);

  return (
    <Card className="self-start col-span-full w-full flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <div className="self-start font-medium">
          {locationAddress ? (
            <div>
              <div>
                <p className="text-4xl">{locationAddress.city.longName}</p>
              </div>
              <div className="flex text-xl">
                <p>{`${locationAddress.region.longName}, ${locationAddress.country.shortName}`}</p>
              </div>
            </div>
          ) : (
            <>
              <Skeleton className="h-12 w-56" />
              <Skeleton className="h-5 w-48 mt-1" />
            </>
          )}
        </div>
        {summary ? (
          <div className="max-w-[400px] text-center text-dandelion-500/90 p-2 bg-frosty-900/20 rounded-lg text-xl font-medium">
            <p>{summary}</p>
          </div>
        ) : (
          <Skeleton className="h-16 w-[350px]" />
        )}
        <div className="text-right flex gap-1">
          <div>
            {weather ? (
              <>
                <p>{weather.current.dt.dateLong}</p>
                <p className="text-xl">{weather.current.dt.time}</p>
              </>
            ) : (
              <>
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-16 mt-1 ml-auto" />
              </>
            )}
          </div>
          <button
            className="self-start cursor-pointer"
            onClick={refreshWeather}
          >
            <span className="material-symbols-outlined text-frosty-200/40 hover:text-frosty-200">
              refresh
            </span>
          </button>
        </div>
      </div>

      <div className="w-full flex gap-8 justify-center items-center px-24">
        {weather ? (
          <>
            <div className="grid grid-cols-[auto_auto] gap-2 mt-4">
              <div className="col-span-full grid grid-cols-subgrid items-center">
                <div className="w-[170px]">
                  <WeatherConditionIcon
                    code={weather.current.weather[0].id}
                    description={weather.current.weather[0].description}
                  />
                </div>
                <div className="flex justify-center text-start">
                  <p className="text-9xl font-light">
                    {Math.round(weather.current.temp)}
                  </p>
                  <p className="flex items-start mt-2 font-semibold">
                    <span className="text-4xl">°</span>
                    <span className="mt-1 text-3xl">{tempUnit.symbol}</span>
                  </p>
                </div>
              </div>
              <div className="col-span-full grid grid-cols-subgrid">
                <div className="col-span-1 flex gap-2 justify-center text-lg">
                  <span className="flex items-center">
                    <span
                      className="material-symbols-outlined text-red-900"
                      style={{ fontSize: "1rem", fontWeight: 300 }}
                    >
                      north
                    </span>
                    {Math.round(weather.daily[0].temp.max)}
                    <span className="text-sm mb-1">°{tempUnit.symbol}</span>
                  </span>
                  <span className="flex items-center">
                    <span
                      className="material-symbols-outlined text-blue-900"
                      style={{ fontSize: "1rem", fontWeight: 300 }}
                    >
                      south
                    </span>
                    {Math.round(weather.daily[0].temp.min)}
                    <span className="text-sm mb-1">°{tempUnit.symbol}</span>
                  </span>
                </div>
                <div className="col-span-1 flex gap-2 justify-center text-lg">
                  Feels Like
                  <span className="flex items-center">
                    {Math.round(weather.current.feels_like)}
                    <span className="text-sm mb-1">°{tempUnit.symbol}</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="flex-grow grid grid-cols-[auto_1fr_auto] max-w-[300px] gap-x-2 self-center *:odd:bg-frosty-200/10 *:even:bg-frosty-200/20">
              <CurrentWeatherDetail className="">
                <span className="col-span-1 flex justify-center">
                  <Wind className="h-6 stroke-[3px]" />
                </span>
                <span className="col-span-1 text-sm w-max">Wind Speed</span>
                <span className="col-span-1 flex justify-end items-center">
                  <span className="mr-2">
                    <CompassArrow
                      className="h-4"
                      deg={weather.current.wind_deg}
                    />
                  </span>
                  <span className="text-lg font-medium">
                    {Math.round(weather.current.wind_speed)}
                  </span>
                  <span className="text-xs self-end mb-1">
                    {windUnit.symbol}
                  </span>
                </span>
              </CurrentWeatherDetail>
              <CurrentWeatherDetail className="">
                <span className="col-span-1 flex justify-center">
                  <DewPoint className="h-6" />
                </span>
                <span className="col-span-1 text-sm w-max">Dew Point</span>
                <span className="col-span-1 flex text-lg font-medium justify-center items-center">
                  {Math.round(weather.current.dew_point)}
                  <span className="text-sm font-normal mb-1">
                    °{tempUnit.symbol}
                  </span>
                </span>
              </CurrentWeatherDetail>
              <CurrentWeatherDetail>
                <span className="col-span-1 flex justify-center">
                  <Humidity className="h-6" />
                </span>
                <span className="col-span-1 text-sm w-max">Humidity</span>
                <span className="col-span-1 flex text-lg font-medium justify-center">
                  {weather.current.humidity}%
                </span>
              </CurrentWeatherDetail>
              <CurrentWeatherDetail className="">
                <span className="col-span-1 flex justify-center">
                  <UVIndex className="h-6" />
                </span>
                <span className="col-span-1 text-sm w-max">UV Index</span>
                <span className="col-span-1 flex gap-2 text-lg font-medium items-center">
                  <span>{Math.round(weather.current.uvi)}/11</span>
                  <span>
                    <Alert
                      varKey="uv"
                      color={uvIndex.color}
                      className="h-4 bg-uvi"
                    />
                  </span>
                </span>
              </CurrentWeatherDetail>
              <CurrentWeatherDetail className="">
                <span className="col-span-1 flex justify-center">
                  <CloudCover className="h-6" />
                </span>
                <span className="col-span-1 text-sm w-max">Cloud Cover</span>
                <span className="col-span-1 flex text-lg font-medium justify-center">
                  {weather.current.clouds}%
                </span>
              </CurrentWeatherDetail>
              <CurrentWeatherDetail className="">
                <span className="col-span-1 flex justify-center">
                  <AirQuality className="h-6" />
                </span>
                <span className="col-span-1 text-sm w-max">Air Quality</span>
                <span className="col-span-1 flex gap-2 text-lg font-medium items-center">
                  {airQuality ? (
                    <>
                      <span className="flex items-center">
                        {airQuality?.level}
                      </span>
                      <span className="flex items-center">
                        <Alert
                          varKey="aqi"
                          color={airQuality?.color}
                          className="h-4 bg-aqi"
                        />
                      </span>
                    </>
                  ) : (
                    <Skeleton className="h-5 w-12" />
                  )}
                </span>
              </CurrentWeatherDetail>
            </div>
          </>
        ) : (
          <>
            <Skeleton className="w-[170px] aspect-square" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-5 w-28 mt-1" />
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

function CurrentWeatherDetail({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: ClassNameValue;
}) {
  return (
    <div
      className={cn(
        "col-span-full grid grid-cols-subgrid items-center px-2 py-1.5",
        className
      )}
    >
      {children}
    </div>
  );
}

type CurrentWeatherProps = {
  locationAddress?: LocationAddress;
  weather: WeatherOverview | null;
  aqi: number | null;
  pollen: PollenData | null;
  summary: string | null;
  refreshWeather: () => void;
  unitType: SystemOfMeasurement;
};
