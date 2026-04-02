import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";

dotenv.config();

// 🔐 Port configurable (production friendly)
const PORT = process.env.PORT || 5000;

// 🔗 Connexion DB avec gestion d’erreur
const startServer = async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connecté");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Erreur de connexion à la base de données :", error);
    process.exit(1); // stop le serveur si la DB échoue
  }
};

startServer();