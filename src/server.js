import app from "./app.js";
import connectDB from "./config/db.js";
import {config} from "dotenv";

config();
connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
  