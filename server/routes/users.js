const express = require("express");

module.exports = (db) => {
  const router = express.Router();

  // Get all users
  router.get("/", (req, res) => {
    db.query("SELECT user_id, full_name, email, user_type FROM users", (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });

  // Add new user
  router.post("/", (req, res) => {
    const { full_name, email, password_hash, user_type } = req.body;
    db.query(
      "INSERT INTO users (full_name, email, password_hash, user_type) VALUES (?, ?, ?, ?)",
      [full_name, email, password_hash, user_type],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User added successfully", userId: result.insertId });
      }
    );
  });

  return router;
};
