"use client";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.header}>
      <div className={`${styles.badge} animate-fadeIn`}>
        Món ăn, Thời tiết và Địa điểm
      </div>

      <h1 className={`${styles.title} serif animate-fadeUp`}>
        Ăn gì<br />
        <em className={styles.accent}>hôm nay?</em>
      </h1>

      <p className={`${styles.description} animate-fadeUp`}>
        Cùng xem thời tiết và gợi ý món ăn phù hợp nhất — rồi tìm luôn quán gần bạn.
      </p>
    </header>
  );
}
