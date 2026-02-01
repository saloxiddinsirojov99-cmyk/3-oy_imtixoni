import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "Admin" },
  permissions: [
    {
      permissionModel: { type: String, required: true },
      permission: [
        {
          type: String,
          enum: ["create", "read", "update", "delete"],
          required: true
        }
      ]
    }
  ]
});

export const Admin = mongoose.model("Admin", adminSchema);
