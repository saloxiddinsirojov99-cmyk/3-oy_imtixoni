import express from "express";
import {config} from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { logger } from "./config/logger.js";
import errorHandler  from "./middlewares/errorHandler.middleware.js";
import authRoutes from "./routes/auth.route.js";
import branchRoutes from "./routes/branch.route.js";
import transportRoutes from "./routes/transport.route.js";
import staffRoutes from "./routes/staff.route.js";
import adminRoutes from "./routes/admin.route.js";

config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl} - ${req.ip}`);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/transports", transportRoutes);
app.use("/api/staffs", staffRoutes);
app.use("/api/admins", adminRoutes);

app.get("/", (req, res) => {
  res.send("Transport Sale API is running!");
});

app.use(errorHandler);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => logger.error("MongoDB connection error: " + err.message));

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
