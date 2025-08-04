import { useEffect } from "react";
import Header from "./components/layout/Header";
// import ThreeHourForecast from "./components/ThreeHourForcast";
// import WeatherDetails from "./components/WeatherDetails";
import CurrentWeather from "./components/cards/currentWeather/CurrentWeather";
import useWeather from "./context/weatherContext/useWeather";
import HourlyForecast from "./components/cards/hourlyForecast/HourlyForecast";

function App() {
  const {
    weather,
    location,
    airQualityIndex,
    pollen,
    setLocationByUserIp,
    refreshWeather,
  } = useWeather();

  function handleSearch(query: string) {
    console.log(query);
  }

  useEffect(() => {
    if (location) return;
    setLocationByUserIp();
  }, [location, setLocationByUserIp]);

  return (
    <div className="min-h-screen flex flex-col bg-image-day bg-cover bg-fixed text-frosty-100 font-[Montserrat]">
      <Header onSearch={handleSearch} />
      <main className="flex-1 max-w-6xl w-full mx-auto mt-4 px-4">
        <div className="grid grid-cols-8 gap-4 ">
          <CurrentWeather
            weather={weather}
            locationAddress={location?.address}
            aqi={airQualityIndex}
            pollen={pollen}
            refreshWeather={refreshWeather}
            unitType={location?.systemOfMeasurement || "imperial"}
          />
          <HourlyForecast hourlyForecast={weather?.hourly} />
          {/* <WeatherDetails weather={weather} /> */}
          {/* <ThreeHourForecast weather={weather} /> */}
        </div>
      </main>
    </div>
  );
}

export default App;
