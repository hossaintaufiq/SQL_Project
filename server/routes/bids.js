const express = require("express");

module.exports = (db) => {
  const router = express.Router();

  // ✅ Get all bids with project + freelancer info
  router.get("/", (req, res) => {
    const query = `
      SELECT b.bid_id, b.bid_amount, b.status, b.created_at,
             u.full_name AS freelancer, p.title AS project
      FROM bids b
      INNER JOIN users u ON b.freelancer_id = u.user_id
      INNER JOIN projects p ON b.project_id = p.project_id
    `;
    db.query(query, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  });

  // ✅ Get bids for a specific project
  router.get("/project/:projectId", (req, res) => {
    const { projectId } = req.params;
    db.query(
      `SELECT b.bid_id, b.bid_amount, b.status, u.full_name AS freelancer
       FROM bids b
       INNER JOIN users u ON b.freelancer_id = u.user_id
       WHERE b.project_id = ?`,
      [projectId],
      (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
      }
    );
  });

  // ✅ Add a new bid
  router.post("/", (req, res) => {
    const { project_id, freelancer_id, bid_amount, message } = req.body;
    db.query(
      "INSERT INTO bids (project_id, freelancer_id, bid_amount, message) VALUES (?, ?, ?, ?)",
      [project_id, freelancer_id, bid_amount, message],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Bid placed successfully", bidId: result.insertId });
      }
    );
  });

  // ✅ Update bid status (accept/reject)
  router.put("/:bidId", (req, res) => {
    const { bidId } = req.params;
    const { status } = req.body; // expected: "accepted" or "rejected"
    db.query(
      "UPDATE bids SET status = ? WHERE bid_id = ?",
      [status, bidId],
      (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Bid status updated", updated: result.affectedRows });
      }
    );
  });

  // ✅ Delete a bid
  router.delete("/:bidId", (req, res) => {
    const { bidId } = req.params;
    db.query("DELETE FROM bids WHERE bid_id = ?", [bidId], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Bid deleted", deleted: result.affectedRows });
    });
  });

  return router;
};
