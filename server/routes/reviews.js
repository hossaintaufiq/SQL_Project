const express = require("express");

module.exports = (db) => {
  const router = express.Router();

  // Get all reviews
  router.get("/", (req, res) => {
    const query = `
      SELECT r.review_id, r.rating, r.comment, r.created_at,
             u.full_name AS reviewer, p.title AS project
      FROM reviews r
      INNER JOIN contracts c ON r.contract_id = c.contract_id
      INNER JOIN users u ON r.reviewer_id = u.user_id
      INNER JOIN projects p ON c.project_id = p.project_id
    `;
    db.query(query, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });

  // Add a review
  router.post("/", (req, res) => {
    const { contract_id, reviewer_id, rating, comment } = req.body;
    db.query(
      "INSERT INTO reviews (contract_id, reviewer_id, rating, comment) VALUES (?, ?, ?, ?)",
      [contract_id, reviewer_id, rating, comment],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Review added", reviewId: result.insertId });
      }
    );
  });

  return router;
};
