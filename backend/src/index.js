import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import quoteRoutes from "./routes/quoteRoutes.js";
import tipRoutes from "./routes/tipRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

dotenv.config();

const app = express();

// мидлвары
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// проверим соединение с БД
pool.connect().then(() => console.log("✅ Connected to PostgreSQL"));

// роуты
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/tips", tipRoutes);
app.use("/api/profile", profileRoutes);

// старт
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
