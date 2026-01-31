import Branch from "../models/branch.model.js";

export async function createBranch(req, res) {
  if (req.role !== "superadmin") return res.status(403).json({ success: false, message: "Sizda ruxsat yo'q" });
  try {
    const branch = new Branch(req.body);
    await branch.save();
    res.json({ success: true, branch });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getAllBranches(req, res) {
  try {
    const branches = await Branch.find();
    res.json({ success: true, branches });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getSingleBranch(req, res) {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) return res.status(404).json({ success: false, message: "Branch topilmadi" });
    res.json({ success: true, branch });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateBranch(req, res) {
  if (req.role !== "superadmin") return res.status(403).json({ success: false, message: "Sizda ruxsat yo'q" });
  try {
    const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!branch) return res.status(404).json({ success: false, message: "Branch topilmadi" });
    res.json({ success: true, branch });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteBranch(req, res) {
  if (req.role !== "superadmin") return res.status(403).json({ success: false, message: "Sizda ruxsat yo'q" });
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) return res.status(404).json({ success: false, message: "Branch topilmadi" });
    res.json({ success: true, message: "Branch o'chirildi" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
