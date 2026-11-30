const express = require('express');
const router = express.Router();
const Part = require('../models/Part');

router.get('/', async (req, res) => {
  try {
    const parts = await Part.find();
    res.render('parts/index', { parts });
  } catch (error) {
    res.status(500).send('Unable to load parts. Please try again.');
  }
});

module.exports = router;