"use client";

import { WeatherData } from "@/lib/services";
import { getWMO } from "@/lib/constants";
import styles from "./WeatherCard.module.css";

interface WeatherCardProps {
  city: string;
  w: WeatherData;
  visible: boolean;
}

export default function WeatherCard({ city, w, visible }: WeatherCardProps) {
  if (!visible) return null;

  const info = getWMO(w.weather_code);
  const temp = Math.round(w.temperature_2m);
  const feels = Math.round(w.apparent_temperature);
  const isHot = temp >= 33;
  const isCold = temp <= 20;

  const accentColor = isHot ? "var(--red)" : isCold ? "var(--blue)" : "var(--amber)";

  return (
    <div className={`${styles.card} animate-fadeUp`}>
      {/* Decorative glow */}
      <div
        className={styles.glow}
        style={{
          background: `radial-gradient(circle, ${accentColor}2e 0%, transparent 70%)`,
        }}
      />

      {/* Top row */}
      <div className={styles.topRow}>
        <div>
          <div className={styles.location}>📍 {city}</div>
          <div className={styles.status}>{info.label}</div>
          <div className={styles.feelsLike}>Cảm giác như {feels}°C</div>
        </div>
        <div className={styles.iconContainer}>
          <div className={styles.icon}>{info.icon}</div>
          <div className={`${styles.temp} mono`} style={{ color: accentColor }}>
            {temp}°
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {[
          { label: "Độ ẩm", val: `${w.relative_humidity_2m}%`, icon: "💧" },
          { label: "Gió", val: `${Math.round(w.wind_speed_10m)} km/h`, icon: "💨" },
          { label: "Mưa", val: w.precipitation > 0 ? `${w.precipitation} mm` : "Không", icon: "🌂" },
        ].map((s) => (
          <div key={s.label} className={styles.statItem}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={`${styles.statValue} mono`}>{s.val}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
