import mongoose from "mongoose";
import permissionSchema from "./permission.model.js";

const staffSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
  role: { type: String, enum: ["staff"], default: "staff" },
  permissions: { type: permissionSchema, default: () => ({}) }
}, { timestamps: true });

export default mongoose.model("Staff", staffSchema);
