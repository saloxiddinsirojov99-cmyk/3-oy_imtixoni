import { Staff } from "../models/staff.model.js";
import { Admin } from "../models/admin.model.js";
import { hashPassword, comparePassword } from "../utils/hash.utl.js";
import { signToken } from "../utils/jwt.js";
import { logger } from "../config/logger.js";

export const register = async (req, res) => {
  try {
    const { username, password, branch, birthDate, gender, role } = req.body;

    const existingUser = await Staff.findOne({ username }) || await Admin.findOne({ username });
    if (existingUser) return res.status(400).json({ message: "Username already exists" });

    const hashedPassword = await hashPassword(password);

    if (role === "Staff") {
      if (!branch) return res.status(400).json({ message: '"branch" is required for Staff' });
      const newStaff = await Staff.create({
        username,
        password: hashedPassword,
        branch,
        birthDate,
        gender,
        role
      });
      return res.json({ message: "Staff registered successfully" });
    }

    if (role === "Admin") {
      if (!branch) return res.status(400).json({ message: '"branch" is required for Admin' });
      const newAdmin = await Admin.create({
        username,
        password: hashedPassword,
        role,
        branch,
        permissions: []
      });
      const token = signToken({ id: newAdmin._id, role: newAdmin.role, username: newAdmin.username });
      return res.json({ message: "Admin registered successfully", token });
    }

    if (role === "SuperAdmin") {
      const newSuperAdmin = await Admin.create({
        username,
        password: hashedPassword,
        role,
        permissions: []});
      const token = signToken({ id: newSuperAdmin._id, role: newSuperAdmin.role, username: newSuperAdmin.username });
      return res.json({ message: "SuperAdmin registered successfully", token });
    }

    return res.status(400).json({ message: "Invalid role" }); 
  } catch (err) {
    logger.error("Register error: " + err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Staff.findOne({ username }) || await Admin.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isValid = await comparePassword(password, user.password);
    if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken({ id: user._id, role: user.role, username: user.username });
    return res.json({ message: "Login successful", token });
  } catch (err) {
    logger.error("Login error: " + err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
