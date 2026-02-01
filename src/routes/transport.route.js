import express from "express";
import {
  addTransport,
  updateTransport,
  deleteTransport,
  getTransports
} from "../controllers/transport.controller.js";

import { checkToken, checkPermission } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { transportSchema } from "../validations/transport.validator.js";

const router = express.Router();

router.get("/", checkToken, checkPermission("Transport", "read"), getTransports);

router.post("/", checkToken, checkPermission("Transport", "create"), validate(transportSchema), addTransport);

router.put("/:id", checkToken, checkPermission("Transport", "update"), updateTransport);

router.delete("/:id", checkToken, checkPermission("Transport", "delete"), deleteTransport);

export default router;
