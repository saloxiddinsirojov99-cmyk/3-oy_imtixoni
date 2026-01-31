import express from "express";
import  checkToken  from "../middlewares/checkToken.js";
import {
  createBranch,
  getAllBranches,
  getSingleBranch,
  updateBranch,
  deleteBranch
} from "../controllers/branch.controller.js";

const router = express.Router();

router.post("/", checkToken, createBranch);
router.get("/", checkToken, getAllBranches);
router.get("/:id", checkToken, getSingleBranch);
router.put("/:id", checkToken, updateBranch);
router.delete("/:id", checkToken, deleteBranch);

export default router;
