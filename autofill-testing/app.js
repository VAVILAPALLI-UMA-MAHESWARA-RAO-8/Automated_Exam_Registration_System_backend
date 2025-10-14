const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Rsrk@1234", // your MySQL password
  database: "autofill_system" // your database name
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL (autofill_system)");
});

// ✅ Default route for login page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// ✅ Login Route — only return that user's data (not all)
app.post("/login", (req, res) => {
  const { email } = req.body; // only email is enough
  const sql = "SELECT * FROM applicants WHERE email = ?";

  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });

    if (results.length > 0) {
      // ✅ Only return that single user's info
      res.json({ success: true, data: results[0] });
    } else {
      res.json({ success: false, message: "Email not found" });
    }
  });
});


// ✅ Start server
app.listen(3000, () => console.log("🚀 Autofill server running on http://localhost:3000"));
