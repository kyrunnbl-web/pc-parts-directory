require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const PORT = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
app.use('/parts', require('./routes/parts'));
app.get('/', (req, res) => {
  res.render('index');
});

// Connect to the database before starting the website
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`Website running at http://localhost:${PORT}`);
    });
  })
  .catch(() => {
    console.error('Database connection failed. Check your Atlas settings.');
    process.exit(1);
  });

