import express from "express";
import {
  addAdmin,
  getAdmins,
  deleteAdmin,
  updateAdmin
} from "../controllers/admin.controller.js";

import { checkToken, checkPermission } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";

import { adminSchema } from "../validations/admin.validator.js";
import { adminUpdateSchema } from "../validations/admin.update.validator.js";

const router = express.Router();
router.get(
  "/",
  checkToken,
  checkPermission("Admin", "read"),
  getAdmins
);
router.post(
  "/",
  checkToken,
  checkPermission("Admin", "create"),
  validate(adminSchema),
  addAdmin
);
router.put(
  "/:id",
  checkToken,
  checkPermission("Branch", "add"), 
  validate(adminUpdateSchema),
  updateAdmin
);
router.delete(
  "/:id",
  checkToken,
  checkPermission("Admin", "delete"),
  deleteAdmin
);

export default router;
