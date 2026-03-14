// backend/routes/predictionRoutes.js
// Mounts prediction-related endpoints on the Express router.

const express = require("express");
const router  = express.Router();

const {
  getPrediction,
  getHistory,
} = require("../controllers/predictionController");

// POST /api/predict  → run ML model, save result, return prediction
router.post("/predict", getPrediction);

// GET  /api/history  → return last 20 stored predictions
router.get("/history", getHistory);

module.exports = router;
