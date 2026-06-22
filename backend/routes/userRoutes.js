const express = require('express');
const router  = express.Router();
const { getUserProfile } = require('../controllers/authController');
const { protect }        = require('../middleware/auth');

// GET /api/users/profile  — Firebase token verified by protect middleware
router.get('/profile', protect, getUserProfile);

module.exports = router;
