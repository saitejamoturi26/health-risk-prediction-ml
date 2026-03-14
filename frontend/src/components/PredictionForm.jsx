// frontend/src/components/PredictionForm.jsx
// Health data input form. Calls the /api/predict endpoint and lifts result up.

import React, { useState } from "react";
import api from "../utils/api";
import styles from "./PredictionForm.module.css";

// ── Field configuration ──────────────────────────────────────────────────────
const FIELDS = [
  {
    key: "pregnancies",
    label: "Pregnancies",
    hint: "Number of times pregnant",
    min: 0,
    max: 20,
    step: 1,
    placeholder: "e.g. 2",
  },
  {
    key: "glucose",
    label: "Glucose",
    hint: "Plasma glucose concentration (mg/dL)",
    min: 0,
    max: 300,
    step: 1,
    placeholder: "e.g. 120",
  },
  {
    key: "bloodPressure",
    label: "Blood Pressure",
    hint: "Diastolic blood pressure (mm Hg)",
    min: 0,
    max: 200,
    step: 1,
    placeholder: "e.g. 70",
  },
  {
    key: "skinThickness",
    label: "Skin Thickness",
    hint: "Triceps skin fold thickness (mm)",
    min: 0,
    max: 100,
    step: 1,
    placeholder: "e.g. 20",
  },
  {
    key: "insulin",
    label: "Insulin",
    hint: "2-Hour serum insulin (mu U/ml)",
    min: 0,
    max: 900,
    step: 1,
    placeholder: "e.g. 85",
  },
  {
  key: "height",
  label: "Height",
  hint: "Height in centimeters",
  min: 50,
  max: 250,
  step: 1,
  placeholder: "e.g. 170",
},
{
  key: "weight",
  label: "Weight",
  hint: "Weight in kilograms",
  min: 20,
  max: 300,
  step: 0.1,
  placeholder: "e.g. 70",
},
{
    key: "diabetesPedigreeFunction",
    label: "Diabetes Pedigree Function",
    hint: "Family history likelihood score",
    min: 0,
    max: 3,
    step: 0.001,
    placeholder: "e.g. 0.351",
  },
  {
    key: "age",
    label: "Age",
    hint: "Patient age in years",
    min: 1,
    max: 120,
    step: 1,
    placeholder: "e.g. 33",
  },
];

const INITIAL_STATE = Object.fromEntries(FIELDS.map((f) => [f.key, ""]));

// ── Component ────────────────────────────────────────────────────────────────
export default function PredictionForm({ onResult }) {
  const [values, setValues] = useState(INITIAL_STATE);
  const [gender, setGender] = useState("male");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    onResult(null);

    try {
      const payload = Object.fromEntries(
  Object.entries(values).map(([k, v]) => [k, Number(v)])
);

 // Calculate BMI from height and weight
 const heightMeters = payload.height / 100;
 payload.bmi = payload.weight / (heightMeters * heightMeters);

 // Remove height and weight before sending to model
 delete payload.height;
 delete payload.weight;

      // If male → pregnancies = 0
      if (gender === "male") {
        payload.pregnancies = 0;
      }

      const { data } = await api.post("/predict", payload);
      onResult(data);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.message ||
        "An unexpected error occurred.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_STATE);
    setGender("male");
    setError(null);
    onResult(null);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      
      {/* Gender Selection */}
      <div className={styles.field}>
        <label className={styles.label}>
          Gender
          <span className={styles.hint}>Select patient gender</span>
        </label>

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className={styles.input}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div className={styles.grid}>
        {FIELDS
          .filter(
            (field) =>
              !(gender === "male" && field.key === "pregnancies")
          )
          .map((field) => (
            <div key={field.key} className={styles.field}>
              <label htmlFor={field.key} className={styles.label}>
                {field.label}
                <span className={styles.hint}>{field.hint}</span>
              </label>

              <input
                id={field.key}
                name={field.key}
                type="number"
                min={field.min}
                max={field.max}
                step={field.step}
                placeholder={field.placeholder}
                value={values[field.key]}
                onChange={handleChange}
                required
                className={styles.input}
              />
            </div>
          ))}
      </div>

      {error && (
        <div className={styles.error} role="alert">
          <span className={styles.errorIcon}>⚠</span> {error}
        </div>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={handleReset}
        >
          Reset
        </button>

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={loading}
        >
          {loading ? (
            <>
              <span className={styles.spinner} />
              Analysing…
            </>
          ) : (
            "Predict Risk →"
          )}
        </button>
      </div>
    </form>
  );
}