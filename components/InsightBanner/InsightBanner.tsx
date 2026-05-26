"use client";

import styles from "./InsightBanner.module.css";

interface InsightBannerProps {
  text?: string;
  visible: boolean;
}

export default function InsightBanner({ text, visible }: InsightBannerProps) {
  if (!visible || !text) return null;
  return (
    <div className={`${styles.banner} animate-fadeUp`}>
      <div className={styles.badge}>✦ AI nhận định</div>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
