import express from "express";
import {
  createTransport,
  getAllTransports,
  getSingleTransport,
  updateTransport,
  deleteTransport,
} from "../controllers/transport.controller.js";

import checkToken from "../middlewares/checkToken.js";

const router = express.Router();

router.post("/", checkToken, (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superadmin")
    return res.status(403).json({ success: false, message: "Forbidden" });
  next();
}, createTransport);

router.get("/", checkToken, async (req, res) => {
  try {
    if (!req.user.permissions?.transport?.read) {
      return res.status(403).json({ success: false, message: "Sizda o‘qish ruxsati yo‘q" });
    }
    const transports = await Transport.find();
    res.json({ success: true, transports });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get("/:id", checkToken, (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superadmin")
    return res.status(403).json({ success: false, message: "Forbidden" });
  next();
}, getSingleTransport);

router.put("/:id", checkToken, (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superadmin")
    return res.status(403).json({ success: false, message: "Forbidden" });
  next();
}, updateTransport);

router.delete("/:id", checkToken, (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superadmin")
    return res.status(403).json({ success: false, message: "Forbidden" });
  next();
}, deleteTransport);


export default router;
