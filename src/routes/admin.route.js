import express from "express";
import checkToken from "../middlewares/checkToken.js";
import {
  createAdmin,
  createSuperAdmin,
  getAllAdmins,
  getSingleAdmin,
  updateAdmin,
  deleteAdmin
} from "../controllers/admin.controller.js";

const router = express.Router();

router.post("/superadmin", createSuperAdmin);
router.post("/", checkToken, createAdmin);
router.get("/", checkToken, getAllAdmins);
router.get("/:id", checkToken, getSingleAdmin);
router.put("/:id", checkToken, updateAdmin);
router.delete("/:id", checkToken, deleteAdmin);

export default router;