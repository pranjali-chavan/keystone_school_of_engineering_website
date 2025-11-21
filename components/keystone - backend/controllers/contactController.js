import db from "../db.js";

export const submitContactForm = (req, res) => {
  const { name, email, subject, message } = req.body;  // FIXED

  if (!name || !email || !subject || !message)
    return res.status(400).json({ success: false, message: "All fields required" });

  const sql =
    "INSERT INTO contact_messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, subject, message], (err, result) => {
    if (err) {
      console.error("❌ Error saving contact:", err);
      return res.status(500).json({ success: false, message: "Database error" });
    }
    res.status(201).json({ success: true, message: "Message saved successfully!" });
  });
};
