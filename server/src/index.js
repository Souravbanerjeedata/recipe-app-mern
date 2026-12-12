import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import { userRouter } from "./routes/Users.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/auth", userRouter);

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    app.listen(3001, () => console.log("SERVER STARTED!"));
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

startServer();
