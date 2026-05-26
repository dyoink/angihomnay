"use client";

import { useState, useRef } from "react";
import {
  getLocation,
  reverseGeocode,
  geocode,
  getWeather,
  WeatherData,
  Suggestion,
} from "@/lib/services";
import { getGeminiSuggestions } from "@/app/actions";

export type Phase = "idle" | "locating" | "geocode" | "weather" | "ai" | "done" | "error";

interface CacheData {
  suggestions: Suggestion;
  city: string;
  weather: WeatherData;
  timestamp: number;
}

const CACHE_KEY = "angihomnay_cache";
const TTL = 10 * 60 * 1000; // 10 minutes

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
    weather: "Xem thời tiết thế nào...",
    ai: "Đợi tí đang nghĩ...",
    done: "",
    error: "",
  };

  const loadFromCache = () => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    try {
      const data: CacheData = JSON.parse(cached);
      return data;
    } catch {
      return null;
    }
  };

  async function run(manualCity?: string) {
    const start = Date.now();
    setError("");
    
    // 1. Check Cache first
    const cached = loadFromCache();
    if (!manualCity && cached && (Date.now() - cached.timestamp < TTL)) {
      console.log("[Cache Hit]", Date.now() - start, "ms");
      setCity(cached.city);
      setWeather(cached.weather);
      setSuggestions(cached.suggestions);
      setPhase("done");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      return;
    }

    setPhase(manualCity ? "geocode" : "locating");
    setStatusMsg(manualCity ? PHASES.geocode : PHASES.locating);
    setWeather(null);
    setSuggestions(null);

    try {
      let lat: number, lon: number, initialCityName: string = "";

      if (manualCity) {
        const geo = await geocode(manualCity);
        lat = geo.lat;
        lon = geo.lon;
        initialCityName = geo.display_name;
        console.log(`[Geocode Manual]`, Date.now() - start, "ms");
      } else {
        const pos = await getLocation();
        lat = pos.coords.latitude;
        lon = pos.coords.longitude;
        console.log(`[GPS Location]`, Date.now() - start, "ms");
      }

      setPhase("geocode");
      setStatusMsg(PHASES.geocode);
      
      // 2. Parallel Geocoding & Weather
      const parallelStart = Date.now();
      const [cityName, weatherData] = await Promise.all([
        initialCityName ? Promise.resolve(initialCityName) : reverseGeocode(lat, lon),
        getWeather(lat, lon)
      ]);
      console.log(`[Parallel Geocode/Weather]`, Date.now() - parallelStart, "ms");

      setCity(cityName);
      setWeather(weatherData);

      setPhase("ai");
      setStatusMsg(PHASES.ai);
      
      // 3. AI Suggestions
      try {
        const aiStart = Date.now();
        const s = await getGeminiSuggestions(cityName, weatherData);
        console.log(`[Gemini AI]`, Date.now() - aiStart, "ms");
        setSuggestions(s);

        // Save to cache
        const cacheData: CacheData = {
          suggestions: s,
          city: cityName,
          weather: weatherData,
          timestamp: Date.now()
        };
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
      } catch (aiError) {
        console.error("AI Error, attempting to load old cache:", aiError);
        if (cached) {
          setSuggestions(cached.suggestions);
        } else {
          throw aiError;
        }
      }

      setPhase("done");
      console.log("[Total Flow]", Date.now() - start, "ms");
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
