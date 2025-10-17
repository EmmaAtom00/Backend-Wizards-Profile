import express from "express";
import dotenv from "dotenv";
import axios from "axios";
import rateLimit from "express-rate-limit";
import { validateEnvVar } from "./util.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Critical env vars — app won't start without these
const MY_EMAIL = validateEnvVar("MY_EMAIL", { critical: true });

// Non-critical env vars — provide defaults and warn if missing
const MY_NAME = validateEnvVar("MY_NAME", {
  warnIfMissing: true,
  defaultValue: "No name provided",
});
const MY_STACK = validateEnvVar("MY_STACK", {
  warnIfMissing: true,
  defaultValue: "No stack provided",
});

// --- RATE LIMITER ---

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

// --- ROUTES ---

app.get("/me", async (req, res) => {
  try {
    const timestamp = new Date().toISOString();

    let catFact;
    try {
      const catResponse = await axios.get("https://catfact.ninja/fact", {
        timeout: 5000,
      });
      catFact = catResponse.data.fact;
    } catch (axiosError) {
      const error = new Error("Failed to fetch cat fact from external API");
      error.statusCode = 502;
      throw error;
    }

    return res.status(200).json({
      status: "success",
      user: {
        email: MY_EMAIL,
        name: MY_NAME,
        stack: MY_STACK,
      },
      timestamp,
      fact: catFact,
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    console.error(error.message);

    res.status(statusCode).json({
      status: "error",
      message: error.message || "An unexpected error occurred",
      timestamp: new Date().toISOString(),
    });
  }
});

// --- 404 HANDLER ---

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    timestamp: new Date().toISOString(),
  });
});

// --- SERVER START ---

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
