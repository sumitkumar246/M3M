import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import enquiryRoutes from "./routes/enquiryRoutes.js";

const { default: mongoose } = require("mongoose");

dotenv.config();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://m3-m.vercel.app"
  ],
  methods: ["GET", "POST"],
}));


app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

app.use("/api", enquiryRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Error:", err.message));

const PORT =5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});




