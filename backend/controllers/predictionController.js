// backend/controllers/predictionController.js
// Contains the request handlers for the /api/predict and /api/history routes.

const path   = require("path");
const { spawn } = require("child_process");

const Prediction = require("../models/Prediction");

// Absolute path to predict.py  (works regardless of working directory)
const PREDICT_SCRIPT = path.resolve(
  __dirname,
  "../../ml-model/predict.py"
);

// Use PYTHON_PATH env var if provided (useful on Windows or with venvs)
const PYTHON = process.env.PYTHON_PATH || "python3";


/**
 * POST /api/predict
 *
 * Body (JSON):
 *   { pregnancies, glucose, bloodPressure, skinThickness,
 *     insulin, bmi, diabetesPedigreeFunction, age }
 *
 * Response (JSON):
 *   { prediction, probability, riskLevel, id }
 */
const getPrediction = async (req, res) => {
  const {
    pregnancies,
    glucose,
    bloodPressure,
    skinThickness,
    insulin,
    bmi,
    diabetesPedigreeFunction,
    age,
  } = req.body;

  // ── Basic validation ────────────────────────────────────────────────────
  const fields = {
    pregnancies, glucose, bloodPressure, skinThickness,
    insulin, bmi, diabetesPedigreeFunction, age,
  };

  for (const [key, val] of Object.entries(fields)) {
    if (val === undefined || val === null || val === "") {
      return res.status(400).json({ error: `Missing required field: ${key}` });
    }
    if (isNaN(Number(val))) {
      return res.status(400).json({ error: `Field "${key}" must be a number` });
    }
  }

  // ── Call Python predict.py ───────────────────────────────────────────────
  // Arguments must be in the same order as the training feature list
  const args = [
    PREDICT_SCRIPT,
    pregnancies,
    glucose,
    bloodPressure,
    skinThickness,
    insulin,
    bmi,
    diabetesPedigreeFunction,
    age,
  ].map(String);

  let stdout = "";
  let stderr = "";

  const pyProcess = spawn(PYTHON, args);

  pyProcess.stdout.on("data", (chunk) => { stdout += chunk.toString(); });
  pyProcess.stderr.on("data", (chunk) => { stderr += chunk.toString(); });

  pyProcess.on("close", async (code) => {
    // Log any Python warnings/errors to the Node console for debugging
    if (stderr) console.warn("[Python stderr]", stderr);

    if (code !== 0) {
      return res.status(500).json({
        error: "Python prediction script exited with an error",
        details: stderr || "No details available",
      });
    }

    // ── Parse Python JSON output ─────────────────────────────────────────
    let result;
    try {
      result = JSON.parse(stdout.trim());
    } catch {
      return res.status(500).json({
        error: "Could not parse Python output",
        raw: stdout,
      });
    }

    if (result.error) {
      return res.status(500).json({ error: result.error });
    }

    // ── Persist to MongoDB ────────────────────────────────────────────────
    try {
      const record = await Prediction.create({
        pregnancies:              Number(pregnancies),
        glucose:                  Number(glucose),
        bloodPressure:            Number(bloodPressure),
        skinThickness:            Number(skinThickness),
        insulin:                  Number(insulin),
        bmi:                      Number(bmi),
        diabetesPedigreeFunction: Number(diabetesPedigreeFunction),
        age:                      Number(age),
        prediction:               result.prediction,
        probability:              result.probability,
        riskLevel:                result.risk_level,
      });

      return res.json({
        prediction:  result.prediction,
        probability: result.probability,
        riskLevel:   result.risk_level,
        id:          record._id,
      });
    } catch (dbError) {
      console.error("[DB] Failed to save prediction:", dbError.message);
      // Still return the prediction even if DB write fails
      return res.json({
        prediction:  result.prediction,
        probability: result.probability,
        riskLevel:   result.risk_level,
        warning:     "Prediction succeeded but could not be saved to database",
      });
    }
  });

  pyProcess.on("error", (err) => {
    console.error("[Spawn error]", err);
    return res.status(500).json({
      error: `Failed to start Python: ${err.message}. ` +
             "Make sure Python is installed and PYTHON_PATH is set correctly.",
    });
  });
};


/**
 * GET /api/history
 *
 * Returns the 20 most recent predictions (newest first).
 */
const getHistory = async (req, res) => {
  try {
    const records = await Prediction.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
    return res.json(records);
  } catch (err) {
    return res.status(500).json({ error: "Could not fetch history" });
  }
};


module.exports = { getPrediction, getHistory };
