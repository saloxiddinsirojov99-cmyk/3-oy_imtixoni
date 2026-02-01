import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  birthDate: Date,
  gender: String,
  role: { type: String, enum: ["Staff", "Admin"], default: "Staff" },
});

export const Staff = mongoose.model("Staff", staffSchema);
