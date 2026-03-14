"""
predict.py
----------
Loads the saved model and scaler, accepts feature values as command-line
arguments, and prints a JSON result that the Node.js backend can parse.

Usage:
    python predict.py <Pregnancies> <Glucose> <BloodPressure> <SkinThickness>
                      <Insulin> <BMI> <DiabetesPedigreeFunction> <Age>

Example:
    python predict.py 6 148 72 35 0 33.6 0.627 50
"""

import json
import os
import pickle
import sys

import numpy as np

# ── Paths ────────────────────────────────────────────────────────────────────
BASE_DIR    = os.path.dirname(__file__)
MODEL_PATH  = os.path.join(BASE_DIR, "model.pkl")
SCALER_PATH = os.path.join(BASE_DIR, "scaler.pkl")


def load_artifacts():
    """Load and return the trained model and scaler."""
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(
            f"model.pkl not found at {MODEL_PATH}. "
            "Please run 'python train_model.py' first."
        )
    if not os.path.exists(SCALER_PATH):
        raise FileNotFoundError(
            f"scaler.pkl not found at {SCALER_PATH}. "
            "Please run 'python train_model.py' first."
        )

    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    with open(SCALER_PATH, "rb") as f:
        scaler = pickle.load(f)

    return model, scaler


def predict(features: list) -> dict:
    """
    Run inference on one sample.

    Parameters
    ----------
    features : list of 8 floats
        [Pregnancies, Glucose, BloodPressure, SkinThickness,
         Insulin, BMI, DiabetesPedigreeFunction, Age]

    Returns
    -------
    dict with keys: prediction (int), probability (float), risk_level (str)
    """
    model, scaler = load_artifacts()

    X = np.array(features, dtype=float).reshape(1, -1)
    X_scaled = scaler.transform(X)

    prediction  = int(model.predict(X_scaled)[0])
    # Probability of the POSITIVE class (diabetes = 1)
    probability = float(model.predict_proba(X_scaled)[0][1])

    risk_level = "High Risk" if prediction == 1 else "Low Risk"

    return {
        "prediction":  prediction,
        "probability": round(probability * 100, 2),   # as a percentage
        "risk_level":  risk_level,
    }


def main():
    if len(sys.argv) != 9:
        error = {
            "error": (
                "Expected 8 feature arguments: "
                "Pregnancies Glucose BloodPressure SkinThickness "
                "Insulin BMI DiabetesPedigreeFunction Age"
            )
        }
        print(json.dumps(error))
        sys.exit(1)

    try:
        features = [float(v) for v in sys.argv[1:]]
        result   = predict(features)
        # Node.js parses stdout as JSON
        print(json.dumps(result))
    except Exception as exc:
        print(json.dumps({"error": str(exc)}))
        sys.exit(1)


if __name__ == "__main__":
    main()
