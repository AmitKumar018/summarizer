import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });


console.log(" GEMINI_API_KEY loaded:", !!process.env.GEMINI_API_KEY);
console.log("  MONGO_URI loaded:", !!process.env.MONGO_URI);

import express from "express";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { connectDB } from "./src/db.js";
import health from "./src/routes/health.js";
import authRoutes from "./src/routes/auth.js";
import summaryRoutes from "./src/routes/summaries.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: "Too many requests, please try again later." },
});
app.use("/summaries", limiter);

app.use("/health", health);
app.use("/auth", authRoutes);
app.use("/summaries", summaryRoutes);

const PORT = process.env.PORT || 3000;
const MONGO = process.env.MONGO_URI;

if (!MONGO) {
  console.error(" MONGO_URI missing in .env");
  process.exit(1);
}
if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY missing in .env");
  process.exit(1);
}

connectDB(MONGO)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`API running on http://localhost:${PORT}`)
    );
  })
  .catch((e) => {
    console.error("Failed to connect DB:", e?.message || e);
    process.exit(1);
  });
