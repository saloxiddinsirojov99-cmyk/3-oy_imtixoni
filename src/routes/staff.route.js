import express from "express";
import {
  createStaff,
  getAllStaff,
  getSingleStaff,
  updateStaff,
  deleteStaff,
} from "../controllers/staff.controller.js";

import checkToken from "../middlewares/checkToken.js";

const router = express.Router();

router.post("/", checkToken, createStaff);

router.get("/", checkToken, getAllStaff);

router.get("/:id", checkToken, getSingleStaff);

router.put("/:id", checkToken, updateStaff);

router.delete("/:id", checkToken, deleteStaff);

export default router;
