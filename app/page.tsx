"use client";

import { useState } from "react";
import Hero from "@/components/Hero/Hero";
import StatusPill from "@/components/StatusPill/StatusPill";
import WeatherCard from "@/components/WeatherCard/WeatherCard";
import InsightBanner from "@/components/InsightBanner/InsightBanner";
import FoodCard from "@/components/FoodCard/FoodCard";
import RestaurantLinks from "@/components/RestaurantLinks/RestaurantLinks";
import Spinner from "@/components/Spinner/Spinner";
import { useFoodFinder } from "@/hooks/useFoodFinder";
import styles from "./page.module.css";

const SkeletonCard = () => (
  <div className={styles.skeletonCard}>
    <div className="skeleton" style={{ width: 38, height: 38, borderRadius: 8, marginBottom: 14 }} />
    <div className="skeleton" style={{ width: "70%", height: 18, marginBottom: 10 }} />
    <div className="skeleton" style={{ width: "90%", height: 12, marginBottom: 6 }} />
    <div className="skeleton" style={{ width: "60%", height: 12, marginBottom: 16 }} />
    <div className="skeleton" style={{ width: 60, height: 22, borderRadius: 100 }} />
  </div>
);

export default function Home() {
  const [manualInput, setManualInput] = useState("");
  const {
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
  } = useFoodFinder();

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualInput.trim()) {
      run(manualInput);
    }
  };

  return (
    <div className={styles.container}>
      <Hero />

      {/* CTA BUTTON & SEARCH */}
      <div className={`${styles.ctaWrapper} animate-fadeUp`} style={{ animationDelay: "240ms" }}>
        <button
          onClick={() => run()}
          disabled={isLoading}
          className={`${styles.mainButton} ${isLoading ? styles.disabled : ""}`}
          style={{
            animation: !isLoading && !isDone ? "breathe 3s ease-in-out infinite" : "none",
          }}
        >
          {isLoading ? <Spinner size={16} /> : <span style={{ fontSize: 18 }}>📍</span>}
          {isLoading ? "Đang xử lý..." : isDone ? "Cập nhật" : "Tự động lấy vị trí"}
        </button>

        <div className={styles.manualSearch}>
          <div className={styles.orText}>Hoặc </div>
          <form onSubmit={handleManualSearch} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Ví dụ: Thanh Xuân, Hà Nội..."
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              disabled={isLoading}
              className={styles.searchInput}
            />
            <button 
              type="submit" 
              disabled={isLoading || !manualInput.trim()} 
              className={styles.searchBtn}
            >
              Tìm kiếm
            </button>
          </form>
        </div>
      </div>

      {/* STATUS */}
      {isLoading && (
        <div className={styles.statusWrapper}>
          <StatusPill text={statusMsg} />
        </div>
      )}

      {/* ERROR */}
      {phase === "error" && (
        <div className={`${styles.errorBox} animate-fadeIn`}>
          ⚠ {error}
        </div>
      )}

      {/* SKELETON */}
      {phase === "ai" && (
        <div>
          <div className={styles.skeletonBanner}>
            <div className="skeleton" style={{ width: 100, height: 11, marginBottom: 10 }} />
            <div className="skeleton" style={{ width: "85%", height: 14, marginBottom: 8 }} />
            <div className="skeleton" style={{ width: "60%", height: 14 }} />
          </div>
          <div className={styles.foodGrid}>
            {[0, 1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      )}

      {/* RESULTS */}
      {(weather || isDone) && (
        <div ref={resultRef}>
          <WeatherCard city={city} w={weather!} visible={!!weather} />
          <InsightBanner text={suggestions?.insight} visible={!!suggestions} />

          {/* Food grid */}
          {suggestions && (
            <section className={styles.resultsSection}>
              <div className={styles.sectionHeader}>
                <h2 className="serif">Món nên ăn hôm nay</h2>
              </div>
              <p className={styles.sectionSubtitle}>
                Gợi ý theo thời tiết · Nhấn để tìm quán trên Maps
              </p>
              <div className={styles.foodGrid}>
                {suggestions.foods.map((f, i) => (
                  <FoodCard key={f.name} food={f} delay={i * 80} city={city} />
                ))}
              </div>
            </section>
          )}

          {/* Restaurant searches */}
          {suggestions?.searches && (
            <RestaurantLinks searches={suggestions.searches} city={city} />
          )}
        </div>
      )}

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>Ăn gì hôm nay?</p>
        <p style={{ marginTop: 4 }}>Món ăn, thời tiết và địa điểm</p>
      </footer>
    </div>
  );
}
