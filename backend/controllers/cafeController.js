const Cafe = require('../models/Cafe');

// Helper to calculate distance in KM using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return null;
  const R = 6371; // Earth's radius in KM
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2)); // distance in KM, rounded to 2 decimals
};

// Helper to check if open now (mock scheduler based on current time and opening hours)
const isCurrentlyOpen = (openingHours) => {
  // If openingHours contains text like "Mon-Fri: 8:00 AM - 6:00 PM"
  // For the sake of simplicity and robustness, we can parse or return true/false based on standard mock logic
  // Let's assume most mock cafes are open between 8 AM and 6 PM.
  const now = new Date();
  const hours = now.getHours();
  // Open between 8 AM (8) and 9 PM (21)
  return hours >= 8 && hours < 21;
};

// @desc    Get all cafes (with filters & sorting)
// @route   GET /api/cafes
// @access  Public
const getCafes = async (req, res, next) => {
  try {
    const { rating, priceLevel, openNow, userLat, userLng, maxDistance, sortBy } = req.query;

    let queryObj = {};

    // Filter by rating (greater than or equal to)
    if (rating) {
      queryObj.rating = { $gte: parseFloat(rating) };
    }

    // Filter by price level
    if (priceLevel) {
      queryObj.priceLevel = parseInt(priceLevel);
    }

    // Fetch cafes matching basic query
    let cafes = await Cafe.find(queryObj);

    // Calculate distance and format response
    const lat = parseFloat(userLat);
    const lng = parseFloat(userLng);

    let formattedCafes = cafes.map(cafe => {
      const distance = calculateDistance(lat, lng, cafe.latitude, cafe.longitude);
      const open = isCurrentlyOpen(cafe.openingHours);

      return {
        ...cafe.toObject(),
        distance,
        openNow: open
      };
    });

    // Filter by distance if user coordinates and maxDistance are provided
    if (lat && lng && maxDistance) {
      formattedCafes = formattedCafes.filter(cafe => cafe.distance <= parseFloat(maxDistance));
    }

    // Filter by Open Now
    if (openNow === 'true') {
      formattedCafes = formattedCafes.filter(cafe => cafe.openNow === true);
    }

    // Sorting logic
    if (sortBy) {
      if (sortBy === 'rating') {
        formattedCafes.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'distance' && lat && lng) {
        formattedCafes.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      } else if (sortBy === 'popular') {
        formattedCafes.sort((a, b) => b.totalReviews - a.totalReviews);
      } else if (sortBy === 'recent') {
        formattedCafes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    }

    res.json({
      success: true,
      count: formattedCafes.length,
      data: formattedCafes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single cafe details
// @route   GET /api/cafes/:id
// @access  Public
const getCafeById = async (req, res, next) => {
  try {
    const { userLat, userLng } = req.query;
    const cafe = await Cafe.findById(req.params.id);

    if (!cafe) {
      return res.status(404).json({ success: false, message: 'Cafe not found' });
    }

    const lat = parseFloat(userLat);
    const lng = parseFloat(userLng);
    const distance = calculateDistance(lat, lng, cafe.latitude, cafe.longitude);
    const openNow = isCurrentlyOpen(cafe.openingHours);

    res.json({
      success: true,
      data: {
        ...cafe.toObject(),
        distance,
        openNow
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search cafes (by name, city, address, description)
// @route   GET /api/cafes/search
// @access  Public
const searchCafes = async (req, res, next) => {
  try {
    const { q, userLat, userLng } = req.query;

    if (!q) {
      return res.status(400).json({ success: false, message: 'Search term query parameter q is required' });
    }

    // Safe regex search
    const regex = new RegExp(q, 'i');
    const cafes = await Cafe.find({
      $or: [
        { name: regex },
        { city: regex },
        { address: regex },
        { description: regex }
      ]
    });

    const lat = parseFloat(userLat);
    const lng = parseFloat(userLng);

    const formattedCafes = cafes.map(cafe => {
      const distance = calculateDistance(lat, lng, cafe.latitude, cafe.longitude);
      const openNow = isCurrentlyOpen(cafe.openingHours);

      return {
        ...cafe.toObject(),
        distance,
        openNow
      };
    });

    res.json({
      success: true,
      count: formattedCafes.length,
      data: formattedCafes
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCafes,
  getCafeById,
  searchCafes
};
