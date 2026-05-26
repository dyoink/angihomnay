"use client";

import { useState } from "react";
import styles from "./FoodCard.module.css";

interface Food {
  name: string;
  emoji: string;
  reason: string;
  tag: string;
  calories?: string;
}

interface FoodCardProps {
  food: Food;
  delay: number;
  city: string;
}

export default function FoodCard({ food, delay, city }: FoodCardProps) {
  const [hovered, setHovered] = useState(false);
  const query = encodeURIComponent(`${food.name} ngon gần ${city}`);
  const href = `https://www.google.com/maps/search/${query}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.card} animate-fadeUp`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.emoji}>{food.emoji}</div>

      <div className={`${styles.name} serif`}>
        {food.name}
      </div>

      <div className={styles.reason}>
        {food.reason}
      </div>

      <div className={styles.footer}>
        <span className={styles.tag}>{food.tag}</span>
        {food.calories && (
          <span className={`${styles.calories} mono`}>{food.calories}</span>
        )}
      </div>

      {hovered && (
        <div className={styles.hoverInfo}>
          <span>Tìm quán gần đây</span>
          <span>→</span>
        </div>
      )}
    </a>
  );
}
