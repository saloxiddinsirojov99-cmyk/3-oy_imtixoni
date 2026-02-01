import { Branch } from "../models/branch.model.js";
import { logger } from "../config/logger.js";

export const getBranches = async (req, res) => {
  try {
    const branches = await Branch.find();
    return res.json({ branches });
  } catch (err) {
    logger.error("Get Branches error: " + err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const addBranch = async (req, res) => {
  try {
    const { name, address, time } = req.body;

    const newBranch = await Branch.create({ name, address, time });
    return res.json({ message: "Branch added successfully", branch: newBranch });
  } catch (err) {
    logger.error("Add Branch error: " + err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const updateBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!branch) return res.status(404).json({ message: "Branch not found" });
    res.json({ message: "Branch updated", branch });
  } catch (err) {
    logger.error("UpdateBranch error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) return res.status(404).json({ message: "Branch not found" });
    res.json({ message: "Branch deleted" });
  } catch (err) {
    logger.error("DeleteBranch error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
