const mongoose = require('mongoose');

const CafeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a cafe name'],
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
  },
  city: {
    type: String,
    required: [true, 'Please add a city'],
    index: true
  },
  latitude: {
    type: Number,
    required: [true, 'Please add latitude coordinates']
  },
  longitude: {
    type: Number,
    required: [true, 'Please add longitude coordinates']
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: 'no-photo.jpg'
  },
  description: {
    type: String,
    default: 'A cozy spot for coffee lovers.'
  },
  openingHours: {
    type: [String],
    default: ['Mon-Fri: 8:00 AM - 6:00 PM', 'Sat-Sun: 9:00 AM - 5:00 PM']
  },
  priceLevel: {
    type: Number,
    default: 2, // 1: $, 2: $$, 3: $$$, 4: $$$$
    min: 1,
    max: 4
  },
  phone: {
    type: String,
    default: 'N/A'
  },
  website: {
    type: String,
    default: 'N/A'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index latitude and longitude to allow queries
CafeSchema.index({ latitude: 1, longitude: 1 });

module.exports = mongoose.model('Cafe', CafeSchema);
