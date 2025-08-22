const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed: ", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// Simple test route
app.get("/", (req, res) => {
  res.send("Freelance Platform API is running 🚀");
});

// Import routes
const userRoutes = require("./routes/users")(db);
const projectRoutes = require("./routes/projects")(db);
const bidRoutes = require("./routes/bids")(db);
const contractRoutes = require("./routes/contracts")(db);
const reviewRoutes = require("./routes/reviews")(db);





app.use("/users", userRoutes);
app.use("/projects", projectRoutes);
app.use("/bids", bidRoutes);
app.use("/contracts", contractRoutes);
app.use("/reviews", reviewRoutes);


// Delete a project
// Delete a project
// Delete a project
app.delete("/projects/:id", (req, res) => {
  const projectId = req.params.id;
  const sql = "DELETE FROM projects WHERE project_id = ?";
  db.query(sql, [projectId], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Project deleted successfully" });
  });
});



// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

