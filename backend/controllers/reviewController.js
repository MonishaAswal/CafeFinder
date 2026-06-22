const Review = require('../models/Review');
const Cafe = require('../models/Cafe');

// @desc    Get all reviews for a cafe
// @route   GET /api/reviews/:cafeId
// @access  Public
const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ cafeId: req.params.cafeId })
      .populate({
        path: 'userId',
        select: 'name'
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a review for a cafe
// @route   POST /api/reviews
// @access  Private
const addReview = async (req, res, next) => {
  try {
    const { cafeId, rating, reviewText } = req.body;

    if (!cafeId || !rating || !reviewText) {
      return res.status(400).json({ success: false, message: 'Please provide cafeId, rating, and review text' });
    }

    // Check if cafe exists
    const cafe = await Cafe.findById(cafeId);
    if (!cafe) {
      return res.status(404).json({ success: false, message: 'Cafe not found' });
    }

    // Check if user has already reviewed this cafe
    const alreadyReviewed = await Review.findOne({
      cafeId,
      userId: req.user._id
    });

    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this cafe. You can edit your existing review instead.' });
    }

    // Create review
    const review = await Review.create({
      cafeId,
      userId: req.user._id,
      userName: req.user.name,
      rating: parseInt(rating),
      reviewText
    });

    res.status(201).json({
      success: true,
      data: review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
const updateReview = async (req, res, next) => {
  try {
    const { rating, reviewText } = req.body;

    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    // Ensure review belongs to user
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this review' });
    }

    // Update fields
    if (rating) review.rating = parseInt(rating);
    if (reviewText) review.reviewText = reviewText;

    await review.save(); // Triggers the save middleware to recalculate cafe ratings

    res.json({
      success: true,
      data: review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    // Ensure review belongs to user
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this review' });
    }

    await review.deleteOne(); // Triggers the deleteOne document hook to recalculate cafe ratings

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReviews,
  addReview,
  updateReview,
  deleteReview
};
