import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  manager: { type: String }
}, { timestamps: true });

export default mongoose.model("Branch", branchSchema);
