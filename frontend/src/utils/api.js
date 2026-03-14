// frontend/src/utils/api.js
// Centralised Axios instance so the base URL is set in one place.

import axios from "axios";

const api = axios.create({
  // The CRA proxy (package.json "proxy") forwards /api/* to localhost:5000
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000, // 15 s — Python cold-start can be slow the first time
});

export default api;
