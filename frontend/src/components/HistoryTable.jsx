// frontend/src/components/HistoryTable.jsx
// Fetches and displays the 20 most recent predictions from the backend.

import React, { useCallback, useEffect, useState } from "react";
import api from "../utils/api";
import styles from "./HistoryTable.module.css";

const fmt = (n) => (n !== undefined && n !== null ? Number(n).toFixed(1) : "—");

export default function HistoryTable({ refreshKey }) {
  const [rows,    setRows]    = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/history");
      setRows(data);
      setError(null);
    } catch {
      setError("Could not load history. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  // Re-fetch whenever a new prediction is submitted (refreshKey changes)
  useEffect(() => { fetchHistory(); }, [fetchHistory, refreshKey]);

  if (loading) return <p className={styles.status}>Loading history…</p>;
  if (error)   return <p className={`${styles.status} ${styles.err}`}>{error}</p>;
  if (rows.length === 0)
    return <p className={styles.status}>No predictions recorded yet.</p>;

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {["Date", "Age", "Glucose", "BMI", "Probability", "Result"].map(
              (h) => <th key={h}>{h}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._id}>
              <td>{new Date(row.createdAt).toLocaleString()}</td>
              <td>{row.age}</td>
              <td>{row.glucose}</td>
              <td>{fmt(row.bmi)}</td>
              <td className={styles.pct}>
                {row.probability != null ? `${row.probability}%` : "—"}
              </td>
              <td>
                <span
                  className={`${styles.badge} ${
                    row.prediction === 1 ? styles.high : styles.low
                  }`}
                >
                  {row.riskLevel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
