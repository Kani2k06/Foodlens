const express = require('express');
const router = express.Router();  // <-- THIS WAS MISSING

// Temporary in-memory donors array
let donors = [];

// POST /api/donors
router.post('/donors', (req, res) => {
  const { name, food, location } = req.body;
  if (!name || !food || !location) {
    return res.status(400).json({ error: "Name, food, and location are required" });
  }
  const newDonor = { id: donors.length + 1, name, food, location };
  donors.push(newDonor);
  res.status(201).json(newDonor);
});

// GET /api/donors
router.get('/donors', (req, res) => {
  res.json(donors);
});

module.exports = router;
