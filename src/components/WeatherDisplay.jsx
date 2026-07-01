import React from "react";
import { useWeatherStore } from "../store/weatherStore";

const WeatherDisplay = () => {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading) {
    return (
      <div className=" text-center py-16 text-blue-500 font-bold tracking-widest animate-bounce uppercase">
        Scanning Atmosphere...📡
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className=" text-center py-16 text-gray-400 dark:text-gray-500 font-medium tracking-wide">
        📍 Enter a city name above to deploy data grid.
      </div>
    );
  }
  return (
    <div className=" p-6 rounded-3xl bg-white/50 dark:bg-[#1e293b]/40 backdrop-blur-2xl border border-black/5 dark:border-white/5 shadow-xl text-center">
      <h2 className=" text-2xl font-black text-text-body">
        {weatherData.name},{weatherData.sys?.country}
      </h2>
      <p className=" text-xs text-gray-400 font-bold uppercase tracking-wider mb-4">
        {weatherData.weather?.[0]?.description}
      </p>
      <div className=" flex justify-center items-center gap-2 my-2">
        <img
          src={`https://openweathermap.org/img/wn/${weatherData.weather?.[0]?.icon}@2x.png`}
          alt="weather icon"
          className=" w-16 h-16 drop-shadow-md"
        />
        <h1 className="text-6xl font-black text-text-body">
          {Math.round(weatherData.main?.temp)}°C
        </h1>
      </div>

      <div className=" grid grid-cols-2 gap-4 mt-6">
        <div className=" p-4 rounded-2xl bg-white/80 dark:bg-[#0f172a]/60 border border-black/5 dark:border-white/5">
          <span className=" block text-xs text-gray-400 font-bold uppercase">
            Humidity
          </span>
          <span className=" text-lg font-bold text-text-body">
            {weatherData.main?.humidity}
          </span>
        </div>
        <div className=" p-4 rounded-2xl bg-white/80 dark:bg-[#0f172a]/60 border border-black/5 dark:border-white/5">
          <span className=" block text-xs text-gray-400 font-bold uppercase">
            Wind Speed
          </span>
          <span className=" text-lg font-bold text-text-body">
            {weatherData.wind?.speed}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
