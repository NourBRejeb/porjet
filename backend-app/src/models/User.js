import mongoose from "mongoose";

// ─── Schéma enfant ──────────────────────────────
const childSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  prenom: { type: String, required: true, trim: true },

  // ✅ remplacé age par dateNaissance
  dateNaissance: { type: String, required: true },

  allergies: { type: String, default: "" }, // optionnel
});

// ─── Schéma utilisateur ─────────────────────────
const userSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    prenom: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["parent", "mie", "admin"],
      required: true,
      default: "parent",
    },

    // spécifique parent
    children: { type: [childSchema], default: [] },

    // ✅ spécifique MIE (OPTIONNEL)
    numeroInscription: {
      type: String,
      required: false,
      default: null,
    },

    phone: { type: String, default: "" },
    address: { type: String, default: "" },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// ─── Middleware pour hash le mot de passe ───────
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const bcrypt = await import("bcryptjs");
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ─── Export ─────────────────────────────────────
export default mongoose.models.User || mongoose.model("User", userSchema);