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

export const getFallbackSuggestions = (temp: number) => {
  if (temp <= 20)
    return {
      insight: "Trời lạnh rồi, cơ thể đang thèm cái gì đó nóng hổi lắm đấy.",
      foods: [
        { name: "Phở bò", emoji: "🍜", reason: "Nước dùng hầm xương, ấm từ trong ra ngoài", tag: "Kinh điển", calories: "~450 kcal" },
        { name: "Bún bò Huế", emoji: "🍲", reason: "Vị cay nồng, giữ ấm suốt buổi sáng", tag: "Cay ấm", calories: "~480 kcal" },
        { name: "Lẩu thập cẩm", emoji: "🫕", reason: "Ăn chung bạn bè, ấm bụng ấm lòng", tag: "Xã hội", calories: "~600 kcal" },
        { name: "Cháo gà", emoji: "🥣", reason: "Nhẹ nhàng, bổ dưỡng cho ngày se lạnh", tag: "Bổ dưỡng", calories: "~280 kcal" },
      ],
      searches: ["phở ngon gần đây", "lẩu ngon", "bún bò Huế"],
    };
  if (temp >= 33)
    return {
      insight: "Nóng thế này mà ăn đồ nóng là gan thật. Cơ thể đang cần giải nhiệt.",
      foods: [
        { name: "Bún đậu mắm tôm", emoji: "🥗", reason: "Mát lạnh, rau tươi, ăn xong nhẹ bụng", tag: "Giải nhiệt", calories: "~380 kcal" },
        { name: "Gỏi cuốn tôm thịt", emoji: "🌯", reason: "Rau mát, tôm tươi, không nặng bụng", tag: "Thanh mát", calories: "~200 kcal" },
        { name: "Cơm tấm bì chả", emoji: "🍽️", reason: "No lâu, đủ chất, ăn trong nhà mát", tag: "No bền", calories: "~550 kcal" },
        { name: "Chè khúc bạch", emoji: "🧊", reason: "Tráng miệng mát lạnh sau bữa chính", tag: "Tráng miệng", calories: "~150 kcal" },
      ],
      searches: ["bún đậu ngon", "gỏi cuốn tươi", "đồ ăn nhẹ gần đây"],
    };
  return {
    insight: "Thời tiết dễ chịu, ăn gì cũng ngon. Đây là lúc thử cái mới đi.",
    foods: [
      { name: "Cơm tấm sườn", emoji: "🍖", reason: "No lâu, đủ chất cho ngày dài", tag: "Chủ đạo", calories: "~550 kcal" },
      { name: "Bún thịt nướng", emoji: "🍡", reason: "Thịt thơm, rau tươi, nước mắm chua ngọt", tag: "Cân bằng", calories: "~420 kcal" },
      { name: "Bánh cuốn nóng", emoji: "🌮", reason: "Tinh tế, nhẹ nhàng, hợp mọi giờ", tag: "Thanh đạm", calories: "~300 kcal" },
      { name: "Mì quảng", emoji: "🍜", reason: "Đậm đà, đủ vị, lâu quên", tag: "Đặc sản", calories: "~480 kcal" },
    ],
    searches: ["cơm tấm ngon gần đây", "bún thịt nướng", "quán ăn sáng ngon"],
  };
};
