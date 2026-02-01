import express from "express";
import {
  addBranch,
  updateBranch,
  deleteBranch,
  getBranches
} from "../controllers/branch.controller.js";

import { checkToken, checkPermission } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { branchSchema } from "../validations/branch.validator.js";

const router = express.Router();

router.get("/", checkToken, checkPermission("Branch", "read"), getBranches);

router.post("/", checkToken, checkPermission("Branch", "create"), addBranch);

router.put("/:id", checkToken, checkPermission("Branch", "update"), updateBranch);

router.delete("/:id", checkToken, checkPermission("Branch", "delete"), deleteBranch);

export default router;