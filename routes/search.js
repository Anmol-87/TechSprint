const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/recyclers.json');

router.get('/search', (req, res) => {
  const search = req.query.search ? req.query.search.toLowerCase().trim() : '';

  // Load recyclers from JSON
  let recyclers = [];
  if (fs.existsSync(dataPath)) {
    const raw = fs.readFileSync(dataPath);
    recyclers = JSON.parse(raw);
  }

  let filteredRecyclers = recyclers;

  if (search) {
    filteredRecyclers = recyclers.filter(r =>
      (r.pincode && r.pincode.includes(search)) ||
      (r.address && r.address.toLowerCase().includes(search)) ||
      (r.landmark && r.landmark.toLowerCase().includes(search))
    );
  }

  // Sort newest first
  filteredRecyclers.sort((a, b) => b.createdAt - a.createdAt);

  res.render('recyclers', { recyclers: filteredRecyclers, search });
});

module.exports = router;