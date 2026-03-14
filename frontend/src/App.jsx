// frontend/src/App.jsx
// Root component: lays out the page, wires form → result → history.

import React, { useState } from "react";
import PredictionForm from "./components/PredictionForm";
import ResultCard     from "./components/ResultCard";
import HistoryTable   from "./components/HistoryTable";
import styles         from "./App.module.css";

export default function App() {
  const [result,     setResult]     = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // When a result arrives, store it and trigger a history refresh
  const handleResult = (data) => {
    setResult(data);
    if (data) setRefreshKey((k) => k + 1);
  };

  return (
    <div className={styles.page}>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.pulse} />
          HealthAI
        </div>
        <p className={styles.tagline}>Diabetes Risk Prediction · Powered by Machine Learning</p>
      </header>

      <main className={styles.main}>
        {/* ── Left column: form ───────────────────────────────────── */}
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Enter Patient Data</h2>
            <p className={styles.cardSub}>
              Fill in all fields and click <strong>Predict Risk</strong> to run
              the Logistic Regression model.
            </p>
          </div>
          <PredictionForm onResult={handleResult} />
        </section>

        {/* ── Right column: result ────────────────────────────────── */}
        <aside className={styles.sidebar}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Prediction Result</h2>
            </div>
            {result ? (
              <ResultCard result={result} />
            ) : (
              <div className={styles.empty}>
                <span className={styles.emptyIcon}>🔬</span>
                <p>Your assessment will appear here once you submit the form.</p>
              </div>
            )}
          </div>

          {/* ── Model info card ──────────────────────────────────── */}
          <div className={`${styles.card} ${styles.infoCard}`}>
            <h3 className={styles.infoTitle}>About the Model</h3>
            <ul className={styles.infoList}>
              <li><span>Dataset</span> Pima Indians Diabetes (768 samples)</li>
              <li><span>Algorithm</span> Logistic Regression</li>
              <li><span>Accuracy</span> ~77 % on test set</li>
              <li><span>Library</span> Scikit-learn</li>
            </ul>
          </div>
        </aside>
      </main>

      {/* ── History section ─────────────────────────────────────────── */}
      <section className={`${styles.card} ${styles.historySection}`}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Recent Predictions</h2>
          <p className={styles.cardSub}>Last 20 assessments stored in MongoDB</p>
        </div>
        <HistoryTable refreshKey={refreshKey} />
      </section>

      <footer className={styles.footer}>
        Built with React · Node.js · Python · MongoDB &nbsp;|&nbsp;
        Health Risk Prediction System — portfolio project
      </footer>
    </div>
  );
}
