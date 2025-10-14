const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 4000;
const SECRET_KEY = "my_secret_key"; // change this to a strong secret

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Rsrk@1234",
  database: "autofill_system"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL Database");
});

// ==================== SIGNUP ====================
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(query, [name, email, hashedPassword], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "⚠️ Email already exists" });
      }
      return res.status(500).json({ message: "❌ Signup failed", error: err });
    }
    res.json({ message: "✅ Signup successful!" });
  });
});

// ==================== LOGIN ====================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: "❌ Login failed", error: err });

    if (results.length === 0) {
      return res.status(400).json({ message: "⚠️ User not found" });
    }

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "⚠️ Invalid password" });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({ 
      message: "✅ Login successful!", 
      token,
      user: { id: user.id, name: user.name, email: user.email } 
    });
  });
});

// ==================== Middleware to Verify Token ====================
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"

  if (!token) return res.status(401).json({ message: "⚠️ Access denied, no token provided" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "❌ Invalid token" });
    req.user = user;
    next();
  });
}

// ==================== PROTECTED ROUTES ====================

// Submit Application (Protected)
app.post("/apply", authenticateToken, (req, res) => {
  const { firstName, surname, email, phone, address } = req.body;

  const query = `INSERT INTO applicants (firstName, surname, email, phone, address) VALUES (?, ?, ?, ?, ?)`;
  db.query(query, [firstName, surname, email, phone, address], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "❌ Error saving application", error: err });
    }
    res.json({ message: "✅ Application submitted successfully!" });
  });
});

// Fetch Applications (Protected)
app.get("/applications", authenticateToken, (req, res) => {
  db.query("SELECT * FROM applicants", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "❌ Error fetching applications" });
    }
    res.json(results);
  });
});

// ==================== TEST ====================
app.get("/", (req, res) => {
  res.send("Server Running with Login/Signup + JWT");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
