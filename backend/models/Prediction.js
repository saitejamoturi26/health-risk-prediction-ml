// backend/models/Prediction.js
// Mongoose schema for storing a single prediction record in MongoDB.

const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
  {
    // ── Input features ──────────────────────────────────────────────────────
    pregnancies: { type: Number, required: true },
    glucose:     { type: Number, required: true },
    bloodPressure:{ type: Number, required: true },
    skinThickness:{ type: Number, required: true },
    insulin:     { type: Number, required: true },
    bmi:         { type: Number, required: true },
    diabetesPedigreeFunction: { type: Number, required: true },
    age:         { type: Number, required: true },

    // ── ML output ───────────────────────────────────────────────────────────
    prediction:  { type: Number, required: true },   // 0 or 1
    probability: { type: Number, required: true },   // 0–100 %
    riskLevel:   { type: String, required: true },   // "Low Risk" | "High Risk"
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

module.exports = mongoose.model("Prediction", predictionSchema);
