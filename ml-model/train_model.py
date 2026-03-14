"""
train_model.py
--------------
Trains a Logistic Regression model on the Pima Indians Diabetes Dataset.
Saves the trained model and scaler to disk as model.pkl and scaler.pkl.

Usage:
    python train_model.py
"""

import os
import pickle
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
)

# ── Paths ────────────────────────────────────────────────────────────────────
DATASET_PATH = os.path.join(os.path.dirname(__file__), "../dataset/diabetes.csv")
MODEL_PATH   = os.path.join(os.path.dirname(__file__), "model.pkl")
SCALER_PATH  = os.path.join(os.path.dirname(__file__), "scaler.pkl")

# ── Feature columns (order MUST match predict.py and the frontend) ────────────
FEATURE_COLS = [
    "Pregnancies",
    "Glucose",
    "BloodPressure",
    "SkinThickness",
    "Insulin",
    "BMI",
    "DiabetesPedigreeFunction",
    "Age",
]
TARGET_COL = "Outcome"


def load_and_clean(path: str) -> pd.DataFrame:
    """Load CSV and handle biologically-impossible zero values."""
    df = pd.read_csv(path)
    print(f"[INFO] Loaded {len(df)} rows from {path}")

    # Columns where 0 is not a valid measurement → replace with column median
    zero_not_valid = [
        "Glucose",
        "BloodPressure",
        "SkinThickness",
        "Insulin",
        "BMI",
    ]
    for col in zero_not_valid:
        n_zeros = (df[col] == 0).sum()
        if n_zeros > 0:
            median_val = df.loc[df[col] != 0, col].median()
            df[col] = df[col].replace(0, median_val)
            print(f"  [CLEAN] {col}: replaced {n_zeros} zeros with median={median_val:.2f}")

    return df


def train() -> None:
    # 1. Load & clean ─────────────────────────────────────────────────────────
    df = load_and_clean(DATASET_PATH)

    X = df[FEATURE_COLS].values
    y = df[TARGET_COL].values

    # 2. Train / test split ───────────────────────────────────────────────────
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    # 3. Feature scaling ──────────────────────────────────────────────────────
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled  = scaler.transform(X_test)

    # 4. Train model ──────────────────────────────────────────────────────────
    model = LogisticRegression(max_iter=1000, random_state=42, solver="lbfgs")
    model.fit(X_train_scaled, y_train)

    # 5. Evaluate ─────────────────────────────────────────────────────────────
    y_pred = model.predict(X_test_scaled)
    acc    = accuracy_score(y_test, y_pred)

    print("\n" + "=" * 50)
    print(f"  Model Accuracy : {acc * 100:.2f}%")
    print("=" * 50)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=["No Diabetes", "Diabetes"]))
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    # 6. Persist model & scaler ───────────────────────────────────────────────
    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)
    with open(SCALER_PATH, "wb") as f:
        pickle.dump(scaler, f)

    print(f"\n[SAVED] model  → {MODEL_PATH}")
    print(f"[SAVED] scaler → {SCALER_PATH}")


if __name__ == "__main__":
    train()
