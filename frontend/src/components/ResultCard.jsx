// frontend/src/components/ResultCard.jsx
// Displays the ML prediction result with a probability bar.

import React from "react";
import styles from "./ResultCard.module.css";

export default function ResultCard({ result }) {
  if (!result) return null;

  const { riskLevel, probability, prediction } = result;
  const isHigh = prediction === 1;

  return (
    <div className={`${styles.card} ${isHigh ? styles.high : styles.low}`}>
      {/* ── Icon + verdict ─────────────────────────────────────────── */}
      <div className={styles.header}>
        <span className={styles.icon}>{isHigh ? "⚠️" : "✅"}</span>
        <div>
          <p className={styles.label}>Assessment Result</p>
          <h2 className={styles.verdict}>{riskLevel}</h2>
        </div>
      </div>

      {/* ── Probability bar ────────────────────────────────────────── */}
      <div className={styles.barSection}>
        <div className={styles.barLabels}>
          <span>Diabetes Probability</span>
          <span className={styles.pct}>{probability}%</span>
        </div>
        <div className={styles.barTrack}>
          <div
            className={`${styles.barFill} ${isHigh ? styles.barHigh : styles.barLow}`}
            style={{ width: `${Math.min(probability, 100)}%` }}
          />
        </div>
        <div className={styles.barRange}>
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      {/* ── Disclaimer ─────────────────────────────────────────────── */}
      <p className={styles.disclaimer}>
        ℹ This is an ML-based estimate, not a medical diagnosis. Please consult
        a healthcare professional for clinical evaluation.
      </p>
    </div>
  );
}
