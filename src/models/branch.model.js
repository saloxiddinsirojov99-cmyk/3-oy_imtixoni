import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String },
  time: { type: String }
});

export const Branch = mongoose.model("Branch", branchSchema);
