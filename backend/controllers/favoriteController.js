const User = require('../models/User');
const Cafe = require('../models/Cafe');

// @desc    Get logged-in user's favorite cafes
// @route   GET /api/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      count: user.favorites.length,
      data: user.favorites
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add cafe to favorites
// @route   POST /api/favorites/add
// @access  Private
const addFavorite = async (req, res, next) => {
  try {
    const { cafeId } = req.body;

    if (!cafeId) {
      return res.status(400).json({ success: false, message: 'Please provide cafeId' });
    }

    // Verify cafe exists
    const cafe = await Cafe.findById(cafeId);
    if (!cafe) {
      return res.status(404).json({ success: false, message: 'Cafe not found' });
    }

    // Find user
    const user = await User.findById(req.user._id);

    // Check if already in favorites
    if (user.favorites.includes(cafeId)) {
      return res.status(400).json({ success: false, message: 'Cafe already in favorites' });
    }

    user.favorites.push(cafeId);
    await user.save();

    res.json({
      success: true,
      message: 'Cafe added to favorites',
      data: user.favorites
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove cafe from favorites
// @route   DELETE /api/favorites/remove
// @access  Private
const removeFavorite = async (req, res, next) => {
  try {
    // Accept cafeId in body or query
    const cafeId = req.body.cafeId || req.query.cafeId;

    if (!cafeId) {
      return res.status(400).json({ success: false, message: 'Please provide cafeId' });
    }

    const user = await User.findById(req.user._id);

    // Check if exists in favorites
    if (!user.favorites.includes(cafeId)) {
      return res.status(400).json({ success: false, message: 'Cafe not in favorites' });
    }

    // Remove from array
    user.favorites = user.favorites.filter(id => id.toString() !== cafeId.toString());
    await user.save();

    res.json({
      success: true,
      message: 'Cafe removed from favorites',
      data: user.favorites
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite
};
