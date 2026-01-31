import Admin from "../models/admin.model.js";
import Staff from "../models/staff.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, password, role, branch, permissions } = req.body;

    if (!role || !["admin", "staff"].includes(role)) {
      return res.status(400).json({ success: false, message: "Role is required (admin or staff)" });
    }

    if (role === "admin" && (!permissions || !permissions.length)) {
      return res.status(400).json({ success: false, message: "Admin must have permissions" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let user;
    if (role === "admin") {
      user = await Admin.create({ username, password: hashedPassword, branch, role });

      for (const perm of permissions) {
        await Permission.create({
          staff: user._id,
          permissionModel: perm.model,
          permission: perm.actions,
        });
      }
    } else {
      user = await Staff.create({ username, password: hashedPassword, branch, role });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(201).json({ success: true, user, token });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    let user = await Admin.findOne({ username });
    if (!user) user = await Staff.findOne({ username });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ success: true, token });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
