import dotenv from "dotenv";
dotenv.config();

console.log(
  "🔍 Debug - ANTHROPIC_API_KEY in server.js:",
  process.env.ANTHROPIC_API_KEY
    ? `Found (${process.env.ANTHROPIC_API_KEY.length} chars)`
    : "NOT FOUND"
);

import express from "express";
import cors from "cors";
import extractionRoutes from "./routes/extraction.js";
import crmRoutes from "./routes/crm.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/extract", extractionRoutes);
app.use("/api/crm", crmRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "CRM Data Filler API is running" });
});

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV}`);
});
