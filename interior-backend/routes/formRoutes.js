// routes/formRoutes.js
import express from "express";
import db from "../db.js";

const router = express.Router();

router.post("/submit", (req, res) => {
  const { name, email, mobile, message } = req.body;

  console.log("Received form data:", req.body);

  const sql = "INSERT INTO contacts (name, email, mobileS, message) VALUES (?, ?, ?, ?)";
  if (!name || !email || !mobile || !message) {
    return res.status(400).json({ success: false, error: "All fields are required." });
  }
  
  const values = [name, email, mobile, message];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      return res.status(500).json({ success: false, error: "Database error", details: err.message });
    }
    console.log("Insert successful. Result:", result);
    res.status(200).json({ success: true, message: "Thankyou for the enquiry! Our Staff will give you a call soon.", insertedId: result.insertId });
  });
});

export default router;
