const admin  = require('../config/firebaseAdmin');
const User   = require('../models/User');
const Review = require('../models/Review');

// @desc    Sync Firebase user → MongoDB after login/register on frontend
//          Creates the user record on first login; returns existing record on
//          subsequent logins. Called immediately after Firebase signs the user in.
// @route   POST /api/auth/sync
// @access  Public (verified via Firebase token in middleware — but uses its own
//          inline verify so it can be called before the user doc exists)
const syncUser = async (req, res, next) => {
  try {
    // Extract and verify the Firebase ID Token directly (user doc may not exist yet)
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: 'No token provided' });
    }

    const decoded = await admin.auth().verifyIdToken(token);

    const { uid, email, name: firebaseName, picture } = decoded;

    // Find or create the MongoDB user record
    let user = await User.findOne({ firebaseUid: uid });

    if (!user) {
      // First login — create MongoDB record from Firebase profile
      user = await User.create({
        firebaseUid : uid,
        name        : firebaseName || email.split('@')[0], // fallback name from email
        email       : email,
        photoURL    : picture || null,
      });
    } else {
      // Update name/photo in case Firebase profile changed
      user.name     = firebaseName || user.name;
      user.photoURL = picture       || user.photoURL;
      await user.save();
    }

    res.json({
      success : true,
      _id     : user._id,
      name    : user.name,
      email   : user.email,
      photoURL: user.photoURL,
    });
  } catch (error) {
    if (error.code && error.code.startsWith('auth/')) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid or expired Firebase token' });
    }
    next(error);
  }
};

// @desc    Get the logged-in user's profile (favorites + review count)
// @route   GET /api/users/profile
// @access  Private (Firebase token verified by protect middleware)
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites');
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User not found' });
    }

    const reviewsCount = await Review.countDocuments({ userId: req.user._id });

    res.json({
      success       : true,
      _id           : user._id,
      name          : user.name,
      email         : user.email,
      photoURL      : user.photoURL,
      favoritesCount: user.favorites.length,
      favorites     : user.favorites,
      reviewsCount,
      createdAt     : user.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { syncUser, getUserProfile };
