"use client";

import { useState } from "react";
import styles from "./RestaurantLinks.module.css";

interface RestaurantRowProps {
  num: number;
  kw: string;
  city: string;
  delay: number;
}

const RestaurantRow = ({ num, kw, city, delay }: RestaurantRowProps) => {
  const [hovered, setHovered] = useState(false);
  const query = encodeURIComponent(`${kw} ${city}`);
  const href = `https://www.google.com/maps/search/${query}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.row} animate-slideIn`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className={`${styles.num} serif`}>{num}</span>
      <div className={styles.info}>
        <div className={styles.keyword}>Tìm "{kw}"</div>
        <div className={styles.source}>Google Maps · {city}</div>
      </div>
      <span className={styles.arrow} style={{ color: hovered ? "var(--amber)" : "var(--faint)" }}>
        ↗
      </span>
    </a>
  );
};

interface RestaurantLinksProps {
  searches: string[];
  city: string;
}

export default function RestaurantLinks({ searches, city }: RestaurantLinksProps) {
  return (
    <section className={styles.section}>
      <div className={styles.divider}>
        <div className={styles.line} />
        <span>Tìm quán gần đây</span>
        <div className={styles.line} />
      </div>

      <h2 className={`${styles.title} serif`}>Quán phù hợp hôm nay</h2>
      <p className={styles.subtitle}>Click để mở Google Maps và xem quán gần {city}</p>

      <div className={styles.list}>
        {searches.map((kw, i) => (
          <RestaurantRow key={kw} num={i + 1} kw={kw} city={city} delay={i * 80} />
        ))}
        <RestaurantRow
          num={searches.length + 1}
          kw={`quán ăn ngon`}
          city={city}
          delay={searches.length * 80}
        />
      </div>

      <div className={styles.ctaContainer}>
        <a
          href={`https://www.google.com/maps/search/${encodeURIComponent("quán ăn ngon " + city)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          🗺️ Xem tất cả trên Google Maps
        </a>
      </div>
    </section>
  );
}
