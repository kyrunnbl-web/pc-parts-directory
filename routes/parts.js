const express = require('express');
const router = express.Router();
const Part = require('../models/Part');

// Get all parts to show on the page
router.get('/', async (req, res) => {
  try {
    const parts = await Part.find();
    res.render('parts/index', { parts });
  } catch (error) {
    res.status(500).send('Unable to load parts. Please try again.');
  }
});

router.get('/new', (req, res) => {
  res.render('parts/new');
});

// Save a new part from the form
router.post('/', async (req, res) => {
  try {
    const { name, category, brand, price, description } = req.body;
    await Part.create({ name, category, brand, price, description });
    res.redirect('/parts');
  } catch (error) {
    res.status(400).send('Could not save part. Check all fields and try again.');
  }
});

router.get('/:id/edit', async (req, res) => {
  try {
    const part = await Part.findById(req.params.id);
    if (!part) return res.status(404).send('Part not found.');
    res.render('parts/edit', { part });
  } catch (error) {
    res.status(400).send('Unable to load this part.');
  }
});

// Save changes to the part and check the fields
router.post('/:id/edit', async (req, res) => {
  try {
    const { name, category, brand, price, description } = req.body;
    const part = await Part.findByIdAndUpdate(req.params.id,
      { name, category, brand, price, description }, { runValidators: true });
    if (!part) return res.status(404).send('Part not found.');
    res.redirect('/parts');
  } catch (error) {
    res.status(400).send('Could not update part. Check all fields and try again.');
  }
});

// Remove the part from the database
router.post('/:id/delete', async (req, res) => {
  try {
    const part = await Part.findByIdAndDelete(req.params.id);
    if (!part) return res.status(404).send('Part not found.');
    res.redirect('/parts');
  } catch (error) {
    res.status(400).send('Could not delete this part.');
  }
});

module.exports = router;
