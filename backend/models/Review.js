const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  cafeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cafe',
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: [true, 'Please add a rating between 1 and 5']
  },
  reviewText: {
    type: String,
    required: [true, 'Please add some text for your review']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Ensure a user can only review a cafe once
ReviewSchema.index({ cafeId: 1, userId: 1 }, { unique: true });

// Static method to calculate and update average rating of a cafe
ReviewSchema.statics.getAverageRating = async function(cafeId) {
  const obj = await this.aggregate([
    { $match: { cafeId: cafeId } },
    {
      $group: {
        _id: '$cafeId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);

  try {
    if (obj.length > 0) {
      await this.model('Cafe').findByIdAndUpdate(cafeId, {
        rating: parseFloat(obj[0].averageRating.toFixed(1)),
        totalReviews: obj[0].totalReviews
      });
    } else {
      await this.model('Cafe').findByIdAndUpdate(cafeId, {
        rating: 0,
        totalReviews: 0
      });
    }
  } catch (err) {
    console.error('Error updating cafe rating:', err);
  }
};

// Call getAverageRating after save
ReviewSchema.post('save', async function() {
  await this.constructor.getAverageRating(this.cafeId);
});

// Call getAverageRating after delete
ReviewSchema.post('deleteOne', { document: true, query: false }, async function() {
  await this.constructor.getAverageRating(this.cafeId);
});

module.exports = mongoose.model('Review', ReviewSchema);
