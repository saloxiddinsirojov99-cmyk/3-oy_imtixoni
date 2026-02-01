import { Admin } from "../models/admin.model.js";
import { hashPassword } from "../utils/hash.utl.js";
import { logger } from "../config/logger.js";

export const getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.json(admins);
  } catch (err) {
    logger.error("GetAdmins error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const addAdmin = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const existing = await Admin.findOne({ username });
    if (existing) return res.status(400).json({ message: "Username already exists" });

    const hashed = await hashPassword(password);

    const admin = await Admin.create({
      username,
      password: hashed,
      role,
      permissions: [] 
    });

    res.json({ message: "Admin added", admin });
  } catch (err) {
    logger.error("AddAdmin error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { permissions } = req.body;

    const admin = await Admin.findById(id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    admin.permissions = permissions;
    await admin.save();

    return res.json({ message: "Admin permissions updated successfully", admin });
  } catch (err) {
    logger.error("Update Admin error: " + err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.json({ message: "Admin deleted" });
  } catch (err) {
    logger.error("DeleteAdmin error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
