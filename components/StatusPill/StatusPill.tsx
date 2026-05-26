"use client";

import Spinner from "../Spinner/Spinner";
import styles from "./StatusPill.module.css";

interface StatusPillProps {
  icon?: React.ReactNode;
  text: string;
}

export default function StatusPill({ icon, text }: StatusPillProps) {
  return (
    <div className={styles.pill}>
      {icon || <Spinner size={14} />}
      <span>{text}</span>
    </div>
  );
}
