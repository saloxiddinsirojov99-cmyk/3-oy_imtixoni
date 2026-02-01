import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authSchema, loginSchema } from "../validations/auth.validator.js";

const router = express.Router();

router.post("/register", validate(authSchema), register);

router.post("/login", validate(loginSchema), login);

export default router;
