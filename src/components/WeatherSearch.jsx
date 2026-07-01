import React, { useState } from "react";
import { useWeatherStore } from "../store/weatherStore";
import toast from "react-hot-toast";
const WeatherSearch = () => {
  const [city, setCity] = useState("");

  const fetchWeather = useWeatherStore((state) => state.fetchWeather);
  const handleSearch = (e) => {
    e.preventDefault();
    if (!city.trim()) {
      return toast.error(`Enter any city?`, {
        style: { borderRadius: "16px", background: "#1e293b", color: "#fff" },
      });
    }
    fetchWeather(city.trim());
    setCity("");
  };
  return (
    <form onSubmit={handleSearch} className=" mb-8 flex gap-3">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="eg. Mandalay"
        className=" flex-1 p-3 rounded-2xl bg-white/80 dark:bg-[#1e293b]/80 backdrop-blur-2xl border border-black/5 dark:border-white/5 outline-none test-sm font-medium text-text-body transition-all focus:border-blue-500"
      ></input>
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold uppercase text-xs px-6 rounded-2xl cursor-pointer transition-all active:scale-95"
      >
        Search
      </button>
    </form>
  );
};

export default WeatherSearch;
