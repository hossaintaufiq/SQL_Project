const express = require("express");

module.exports = (db) => {
  const router = express.Router();

  // Get all contracts with project + freelancer info
  router.get("/", (req, res) => {
    const query = `
      SELECT c.contract_id, c.payment, c.status, c.start_date, c.end_date,
             u.full_name AS freelancer, p.title AS project
      FROM contracts c
      INNER JOIN users u ON c.freelancer_id = u.user_id
      INNER JOIN projects p ON c.project_id = p.project_id
    `;
    db.query(query, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });

  // Create contract (after bid is accepted)
  router.post("/", (req, res) => {
    const { project_id, freelancer_id, payment, end_date } = req.body;
    db.query(
      "INSERT INTO contracts (project_id, freelancer_id, payment, end_date) VALUES (?, ?, ?, ?)",
      [project_id, freelancer_id, payment, end_date],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Contract created", contractId: result.insertId });
      }
    );
  });

  // Update contract status
  router.put("/:contractId", (req, res) => {
    const { contractId } = req.params;
    const { status } = req.body;
    db.query(
      "UPDATE contracts SET status = ? WHERE contract_id = ?",
      [status, contractId],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Contract updated", updated: result.affectedRows });
      }
    );
  });

  return router;
};
