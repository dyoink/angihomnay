import { getWMO, getFallbackSuggestions } from "./constants";

export async function getLocation(): Promise<GeolocationPosition> {
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("Trình duyệt không hỗ trợ GPS"));
    navigator.geolocation.getCurrentPosition(
      res,
      (e) => {
        if (e.code === 1) rej(new Error("Chưa cấp quyền vị trí. Cho phép trong cài đặt trình duyệt nhé."));
        else rej(new Error("Không xác định được vị trí. Thử lại sau."));
      },
      { 
        timeout: 10000, 
        maximumAge: 0, // Force fresh location
        enableHighAccuracy: true // Request high accuracy (GPS if available)
      }
    );
  });
  
}

export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=vi`);
    const d = await r.json();
    const a = d.address;

    // Improved logic for Vietnam addresses
    return a.suburb || a.city_district || a.town || a.city || a.county || a.state || "Vị trí của bạn";
  } catch {
    return "Vị trí của bạn";
  }
}

export async function geocode(cityName: string): Promise<{ lat: number; lon: number; display_name: string }> {
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=1&accept-language=vi`);
  const d = await r.json();
  if (!d || d.length === 0) throw new Error("Không tìm thấy địa điểm này. Thử tên khác nhé.");
  return {
    lat: parseFloat(d[0].lat),
    lon: parseFloat(d[0].lon),
    display_name: d[0].display_name.split(',')[0] // Get first part of name
  };
}

export interface WeatherData {
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  precipitation: number;
}

export async function getWeather(lat: number, lon: number): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&timezone=auto`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("Không lấy được thời tiết");
  return (await r.json()).current;
}

export interface Suggestion {
  insight: string;
  foods: {
    name: string;
    emoji: string;
    reason: string;
    tag: string;
    calories?: string;
  }[];
  searches: string[];
}

export async function getAISuggestions(city: string, weather: WeatherData): Promise<Suggestion> {
  // Note: For now, we use the fallback or an environment-based API call.
  // In a real Next.js app, this would likely be a Server Action or a call to the C# backend.
  
  // Simulation of the prompt-based logic (simplified for this migration phase)
  // For the actual implementation, we'll use fallback unless an API key is provided.
  return getFallbackSuggestions(Math.round(weather.temperature_2m));
}
