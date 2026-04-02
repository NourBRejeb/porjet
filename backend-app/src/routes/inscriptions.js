import express from "express";
import Inscription from "../models/Inscription.js";

const router = express.Router();

// POST /api/inscriptions
router.post("/", async (req, res) => {
  try {
    const { parent, telephone, enfants } = req.body;

    if (!parent || !telephone) {
      return res.status(400).json({ message: "Parent et téléphone requis" });
    }

    const newInscription = await Inscription.create({ parent, telephone, enfants });

    res.status(201).json({
      message: "Inscription enregistrée avec succès",
      data: newInscription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;