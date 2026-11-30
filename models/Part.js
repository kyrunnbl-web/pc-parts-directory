const mongoose = require('mongoose');

// Set the fields and rules for each part
const partSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['CPU', 'GPU', 'Motherboard', 'RAM', 'Storage', 'Power Supply', 'Case']
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true,
    trim: true
  }
});

module.exports = mongoose.model('Part', partSchema);