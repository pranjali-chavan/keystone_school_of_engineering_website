import express from "express";
import db from "../db.js"; // adjust the path if needed

const router = express.Router(); // ✅ Create router first

// POST route for newsletter subscription
router.post("/subscribe", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const sql = "INSERT INTO newsletter_subscribers (email) VALUES (?)";
  db.query(sql, [email], (err, result) => {
    
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "Email already subscribed" });
      }
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(201).json({ message: "Subscribed successfully!" });
  });
});

// ✅ Export router as default
export default router;
