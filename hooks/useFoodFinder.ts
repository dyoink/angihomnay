"use client";

import { useState, useRef } from "react";
import {
  getLocation,
  reverseGeocode,
  geocode,
  getWeather,
  getAISuggestions,
  WeatherData,
  Suggestion,
} from "@/lib/services";

export type Phase = "idle" | "locating" | "geocode" | "weather" | "ai" | "done" | "error";

export function useFoodFinder() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const PHASES: Record<Phase, string> = {
    idle: "",
    locating: "Đang lấy vị trí GPS...",
    geocode: "Xác định địa điểm...",
    weather: "Đang lấy thông tin thời tiết...",
    ai: "AI đang phân tích và gợi ý...",
    done: "",
    error: "",
  };

  async function run(manualCity?: string) {
    setError("");
    setPhase(manualCity ? "geocode" : "locating");
    setStatusMsg(manualCity ? PHASES.geocode : PHASES.locating);
    setWeather(null);
    setSuggestions(null);

    try {
      let lat: number, lon: number, c: string;

      if (manualCity) {
        const geo = await geocode(manualCity);
        lat = geo.lat;
        lon = geo.lon;
        c = geo.display_name;
        console.log(`[Manual Location] ${c}: Lat=${lat}, Lon=${lon}`);
      } else {
        const pos = await getLocation();
        lat = pos.coords.latitude;
        lon = pos.coords.longitude;
        console.log(`[Auto Location] Lat=${lat}, Lon=${lon}`);
        setPhase("geocode");
        setStatusMsg(PHASES.geocode);
        c = await reverseGeocode(lat, lon);
      }

      setCity(c);

      setPhase("weather");
      setStatusMsg(PHASES.weather);
      const w = await getWeather(lat, lon);
      setWeather(w);

      setPhase("ai");
      setStatusMsg(PHASES.ai);
      const s = await getAISuggestions(c, w);
      setSuggestions(s);

      setPhase("done");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e: any) {
      setError(e.message || "Có lỗi xảy ra. Thử lại nhé.");
      setPhase("error");
    }
  }

  const isLoading = ["locating", "geocode", "weather", "ai"].includes(phase);
  const isDone = phase === "done";

  return {
    phase,
    statusMsg,
    error,
    city,
    weather,
    suggestions,
    resultRef,
    run,
    isLoading,
    isDone,
  };
}
