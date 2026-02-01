import jwt from "jsonwebtoken";
import { Admin } from "../models/admin.model.js";
import { logger } from "../config/logger.js";
export const checkToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Token missing" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token missing" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (err) {
    logger.error("Token verification error: " + err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};
export const checkPermission = (model, action) => {
  return async (req, res, next) => {
    const { role, id } = req.user;

    if (role === "SuperAdmin") return next(); 

    const admin = await Admin.findById(id);
    if (!admin) return res.status(403).json({ message: "Admin not found" });

    const hasPermission = admin.permissions?.some(
      p => p.permissionModel === model && p.permission.includes(action)
    );

    if (!hasPermission) return res.status(403).json({ message: "Permission denied" });

    next();
  };
};
