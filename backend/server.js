// backend/server.js
// Entry point for the Express API server.

require("dotenv").config();

const express = require("express");
const cors    = require("cors");

const connectDB          = require("./config/db");
const predictionRoutes   = require("./routes/predictionRoutes");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());                         // allow React dev server (port 3000)
app.use(express.json());                 // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api", predictionRoutes);

// Health-check endpoint (useful in CI / Docker)
app.get("/", (_req, res) =>
  res.json({ status: "ok", message: "Health Risk Prediction API is running" })
);

// 404 handler
app.use((_req, res) =>
  res.status(404).json({ error: "Route not found" })
);

// ── Start ────────────────────────────────────────────────────────────────────
connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`[Server] Listening on http://localhost:${PORT}`)
  );
});
