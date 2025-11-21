import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./db.js";

import homeRoutes from "./routes/homeRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import academicsRoutes from "./routes/academicsRoutes.js";
import admissionsRoutes from "./routes/admissionsRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/newsletter", newsletterRoutes);

// Test DB connection
db.query("SELECT 1", (err) => {
  if (err) console.log("❌ MySQL not connected");
  else console.log("✅ MySQL connection verified");
});

// Routes
app.use("/api/home", homeRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/academics", academicsRoutes);
app.use("/api/admissions", admissionsRoutes);
app.use("/api/contact", contactRoutes);
app.get("/", (req, res) => {
  res.send("Admission Enquiry Backend is running");
});

// Submit Enquiry
app.post("/api/enquiry", (req, res) => {
  const { name, email, phone, branch, message } = req.body;

  if (!name || !email || !phone || !branch) {
    return res.status(400).json({ error: "Please fill all required fields" });
  }

  const sql = "INSERT INTO enquirie (name, email, phone, branch, message) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, branch, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Enquiry submitted successfully" });
  });
});

// Get all enquiries (optional for admin)
app.get("/api/enquirie", (req, res) => {
  const sql = "SELECT * FROM enquirie ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
