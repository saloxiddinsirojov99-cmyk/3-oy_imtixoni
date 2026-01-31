import jwt from "jsonwebtoken";
import Admin from "../models/admin.model.js";
import Staff from "../models/staff.model.js";

const secret = "your_jwt_secret";

export default async function checkToken(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ success: false, message: "No token provided" });

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, secret);

        if (decoded.role === "admin") {
            const admin = await Admin.findById(decoded.id);
            if (!admin) return res.status(401).json({ success: false, message: "Admin not found" });
            req.user = admin;
        } else if (decoded.role === "staff") {
            const staff = await Staff.findById(decoded.id);
            if (!staff) return res.status(401).json({ success: false, message: "Staff not found" });
            req.user = staff;
        } else if (decoded.role === "superadmin") {
            req.user = { role: "superadmin", _id: decoded.id }; 
        } else {
            return res.status(401).json({ success: false, message: "Invalid role" });
        }


        req.role = decoded.role;
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: "Invalid token" });
    }
}
