import mongoose from "mongoose";

const childSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  dateNaissance: { type: String }, // ou Date si tu veux gérer les dates
});

const inscriptionSchema = new mongoose.Schema({
  parent: { type: String, required: true },
  telephone: { type: String, required: true },
  enfants: [childSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Inscription || mongoose.model("Inscription", inscriptionSchema);