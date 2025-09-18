const express = require('express');
const router = express.Router();

// GET /api/foods
router.get('/foods', (req, res) => {
    res.json([
        { id: 1, name: "Pizza", calories: 266 },
        { id: 2, name: "Burger", calories: 295 },
        { id: 3, name: "Pasta", calories: 131 }
    ]);
});

module.exports = router;
