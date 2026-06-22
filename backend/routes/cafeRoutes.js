const express = require('express');
const router = express.Router();
const { getCafes, getCafeById, searchCafes } = require('../controllers/cafeController');

router.get('/', getCafes);
router.get('/search', searchCafes);
router.get('/:id', getCafeById);

module.exports = router;
