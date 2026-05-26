export const WMO: Record<number, { label: string; icon: string; mood: string }> = {
  0: { label: "Trời quang", icon: "☀️", mood: "bright" },
  1: { label: "Ít mây", icon: "🌤️", mood: "mild" },
  2: { label: "Có mây", icon: "⛅", mood: "mild" },
  3: { label: "Nhiều mây", icon: "☁️", mood: "overcast" },
  45: { label: "Sương mù", icon: "🌫️", mood: "foggy" },
  48: { label: "Sương mù dày", icon: "🌫️", mood: "foggy" },
  51: { label: "Mưa phùn", icon: "🌦️", mood: "rainy" },
  61: { label: "Mưa nhỏ", icon: "🌧️", mood: "rainy" },
  63: { label: "Mưa vừa", icon: "🌧️", mood: "rainy" },
  65: { label: "Mưa to", icon: "⛈️", mood: "stormy" },
  80: { label: "Mưa rào", icon: "🌦️", mood: "rainy" },
  95: { label: "Giông bão", icon: "⛈️", mood: "stormy" },
};

export const getWMO = (code: number) => {
  const keys = Object.keys(WMO)
    .map(Number)
    .sort((a, b) => b - a);
  for (const k of keys) if (code >= k) return WMO[k];
  return { label: "Thời tiết", icon: "🌡️", mood: "mild" };
};
