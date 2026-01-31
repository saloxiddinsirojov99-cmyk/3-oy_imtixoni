import express from "express";
import staffRoutes from "./routes/staff.route.js";
import authRoutes from "./routes/auth.route.js";
import branchRoutes from "./routes/branch.route.js";
import adminRoutes from "./routes/admin.route.js";
import transportRoutes from "./routes/transport.route.js";


import errorHandler from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());
app.use("/transports", transportRoutes);


app.use("/auth", authRoutes);
app.use("/branches", branchRoutes);
app.use("/staffs", staffRoutes);
app.use("/admins", adminRoutes);

app.use(errorHandler);

export default app;
