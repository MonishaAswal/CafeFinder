const express = require('express');
const router = express.Router();
const { getFavorites, addFavorite, removeFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

// All favorites routes are protected
router.use(protect);

router.get('/', getFavorites);
router.post('/add', addFavorite);
router.delete('/remove', removeFavorite);

module.exports = router;
