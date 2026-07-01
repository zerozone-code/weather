import axios from "axios";
import { create } from "zustand";
import { toast } from "react-hot-toast";

const API_KEY = "76b3ca808cc37d48ec75bdfc50d75d1a";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const useWeatherStore = create((set) => ({
  weatherData: null,
  isLoading: false,

  fetchWeather: async (city) => {
    if (!city.trim()) return;
    set({ isLoading: true });

    try {
      const res = await axios.get(
        `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`,
      );

      set({ weatherData: res.data, isLoading: false });
      toast.success(`Weather details loaded for ${res.data.name}! ☀️`, {
        style: { borderRadius: "16px", background: "#1e293b", color: "#fff" },
      });
    } catch (error) {
      console.log(error);
      set({ isLoading: false, weatherData: null });

      toast.error("City not found or API Error!", {
        style: {
          borderRadius: "16px",
          background: "#1e193b",
          color: "#fff",
        },
      });
    }
  },
}));
