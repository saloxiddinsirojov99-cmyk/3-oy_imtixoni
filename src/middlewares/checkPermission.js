import Permission from "../models/permission.model.js";

export function checkPermission(resource, action) {
    return async (req, res, next) => {
        if (req.role === "superadmin") return next();
        if (req.role !== "admin") return res.status(403).json({ success: false, message: "Sizda ruxsat yo'q" });

        const permission = await Permission.findOne({ admin: req.user._id });
        if (!permission || !permission.permissions[resource]?.[action]) {
            return res.status(403).json({ success: false, message: "Sizda ruxsat yo'q" });
        }

        next();
    };
}