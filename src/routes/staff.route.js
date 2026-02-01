import express from "express";
import {
  getStaffs,
  getStaffById,
  updateStaff,
  deleteStaff
} from "../controllers/staff.controller.js";

import { checkToken, checkPermission } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", checkToken, checkPermission("Staff", "read"), getStaffs);
router.get("/:id", checkToken, checkPermission("Staff", "read"), getStaffById);
router.put("/:id", checkToken, checkPermission("Staff", "update"), updateStaff);
router.delete("/:id", checkToken, checkPermission("Staff", "delete"), deleteStaff);

export default router;
