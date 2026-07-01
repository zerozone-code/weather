import React from "react";
import Navbar from "./components/Navbar";
import WeatherSearch from "./components/WeatherSearch";
import { Toaster } from "react-hot-toast";
import WeatherDisplay from "./components/WeatherDisplay";

const App = () => {
  return (
    <div className=" min-h-screen relative overflow-hidden">
      <Toaster position="top-right" />

      {/* glow */}
      <div className=" absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-500/15 blur-[150px] rounded-full pointer-events-none"></div>
      <div className=" absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none"></div>
      <Navbar />

      <main className=" pt-32 pb-6 px-4 max-w-md mx-auto relative z-50">
        <WeatherSearch />
        <WeatherDisplay />
      </main>
    </div>
  );
};

export default App;
