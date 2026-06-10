import express from "express";
import Enquiry from "../models/Enquiry.js";

const router = express.Router();

router.post("/enquiry", async (req, res) => {
  try {
    console.log("Received Data:", req.body);

    const enquiry = new Enquiry(req.body);
    await enquiry.save();

    res.status(201).json({
      success: true,
      message: "Enquiry saved successfully",
      data: enquiry,
    });
  } catch (error) {
    console.log("Save Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Data not saved",
      error: error.message,
    });
  }
});

export default router;