import Admin from "../models/admin.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const secret = "your_jwt_secret";

export const createAdmin = async (req, res) => {
    const { username, password, branch, role, permissions } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({ username, password: hashedPassword, branch, role });
    await admin.save();

    if (permissions) {
        for (const perm of permissions) {
            await Permission.create({
                user: admin._id,
                role: "admin",
                model: perm.model,
                actions: perm.actions
            });
        }
    }

    const token = jwt.sign({ id: admin._id, role: "admin" }, secret, { expiresIn: "24h" });
    res.json({ success: true, admin, token });
};

export const loginAdmin = async (req, res) => {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id, role: "admin" }, secret, { expiresIn: "24h" });
    res.json({ success: true, token });
};

export const getAllAdmins = async (req, res) => {
    const admins = await Admin.find();
    res.json({ success: true, admins });
};

export const getSingleAdmin = async (req, res) => {
    const admin = await Admin.findById(req.params.id);
    if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
    res.json({ success: true, admin });
};

export const updateAdmin = async (req, res) => {
    const { username, password, branch, role, permissions } = req.body;
    const updateData = {};

    if (username) updateData.username = username;
    if (password) updateData.password = await bcrypt.hash(password, 10);
    if (branch) updateData.branch = branch;
    if (role) updateData.role = role;

    const admin = await Admin.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (permissions) {
        await Permission.deleteMany({ user: admin._id });
        for (const perm of permissions) {
            await Permission.create({
                user: admin._id,
                role: "admin",
                model: perm.model,
                actions: perm.actions
            });
        }
    }

    res.json({ success: true, admin });
};

export const deleteAdmin = async (req, res) => {
    await Admin.findByIdAndDelete(req.params.id);
    await Permission.deleteMany({ user: req.params.id });
    res.json({ success: true, message: "Admin deleted" });
};
export async function createSuperAdmin(req, res) {
  try {
    const { username, password } = req.body;
    const exists = await Admin.findOne({ username });
    if (exists) return res.status(400).json({ success: false, message: "Username mavjud" });

    const hashed = await bcrypt.hash(password, 10);
    const admin = new Admin({ username, password: hashed, role: "superadmin" });
    await admin.save();

    const token = jwt.sign({ id: admin._id, role: admin.role }, secret, { expiresIn: "7d" });

    res.json({ success: true, admin, token });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
