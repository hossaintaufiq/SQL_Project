const express = require("express");

module.exports = (db) => {
  const router = express.Router();

  // Get all projects
  router.get("/", (req, res) => {
  const query = `
    SELECT p.project_id, p.title, p.description, p.budget, u.full_name AS client_name
    FROM projects p
    INNER JOIN users u ON p.client_id = u.user_id
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});


  // Add new project
  router.post("/", (req, res) => {
    const { client_id, title, description, budget } = req.body;
    db.query(
      "INSERT INTO projects (client_id, title, description, budget) VALUES (?, ?, ?, ?)",
      [client_id, title, description, budget],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Project created successfully", projectId: result.insertId });
      }
    );
  });

  return router;
};
