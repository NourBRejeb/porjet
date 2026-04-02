import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// 🔐 CORS configuré (sécurisé)
app.use(
  cors({
    origin: "*", // en dev (à limiter en production)
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 📦 Middleware JSON
app.use(express.json());

// 🧾 Logs simples (utile pour debug)
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`);
  next();
});

// 🔐 Routes
app.use("/api/auth", authRoutes);

// ❌ Route 404 (si route inexistante)
app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

export default app;