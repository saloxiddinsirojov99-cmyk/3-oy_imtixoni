import jwt from "jsonwebtoken";

const token = jwt.sign(
  { id: "superadminid123", role: "superadmin" },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

console.log(token);