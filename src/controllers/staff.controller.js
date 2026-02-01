import { Staff } from "../models/staff.model.js";
import { logger } from "../config/logger.js";
export const getStaffs = async (req, res) => {
  try {
    const staffs = await Staff.find().populate("branch");
    res.json(staffs);
  } catch (err) {
    logger.error("GetStaffs error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getStaffById = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id).populate("branch");
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json(staff);
  } catch (err) {
    logger.error("GetStaffById error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json({ message: "Staff updated", staff });
  } catch (err) {
    logger.error("UpdateStaff error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json({ message: "Staff deleted" });
  } catch (err) {
    logger.error("DeleteStaff error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
