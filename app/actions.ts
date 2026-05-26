"use server";

import { WeatherData, Suggestion } from "@/lib/services";

export async function getGeminiSuggestions(city: string, weather: WeatherData): Promise<Suggestion> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing API Key");
  }

  const prompt = `
Bạn là chuyên gia ẩm thực Việt Nam.
Dựa trên: Địa điểm ${city}, Nhiệt độ ${Math.round(weather.temperature_2m)}°C, Mã thời tiết WMO ${weather.weather_code}.

Hãy gợi ý 4 món ăn phù hợp. Trả về định dạng JSON sau:
{
  "insight": "Một câu phân tích ngắn gọn về thời tiết",
  "foods": [
    {"name": "Tên món", "emoji": "...", "reason": "...", "tag": "...", "calories": "~... kcal"}
  ],
  "searches": ["3 từ khóa tìm kiếm Maps"]
}
`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Lỗi API");
    }

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) throw new Error("AI không phản hồi");

    console.log("[Gemini Raw]:", text);

    // Trích xuất JSON từ chuỗi bất kỳ
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("AI trả về sai định dạng");
    
    return JSON.parse(match[0]) as Suggestion;
  } catch (error: any) {
    console.error("[Fatal Error]:", error.message);
    throw error;
  }
}
