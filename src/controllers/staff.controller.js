import Staff from "../models/staff.model.js";
import bcrypt from "bcrypt";

export const createStaff = async (req, res, next) => {
  try {
    const { username, password, role, branch, gender } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    const newStaff = await Staff.create({
      username,
      password: hashed,
      role,
      branch,
      gender,
    });

    res.json({ success: true, data: newStaff });
  } catch (err) {
    next(err);
  }
};

export const getAllStaff = async (req, res, next) => {
  try {
    const user = req.user;
    let staffList;
    if (user.role === "superadmin") {
      staffList = await Staff.find();
    } else {
      staffList = await Staff.find({ branch: user.branch });
    }
    res.json({ success: true, data: staffList });
  } catch (err) {
    next(err);
  }
};

export const getSingleStaff = async (req, res, next) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: staff });
  } catch (err) {
    next(err);
  }
};

export const updateStaff = async (req, res, next) => {
  try {
    const updated = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteStaff = async (req, res, next) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};
