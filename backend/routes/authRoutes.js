const express = require('express');
const router  = express.Router();
const { syncUser } = require('../controllers/authController');

// POST /api/auth/sync
// Called by the frontend right after Firebase signs the user in.
// Verifies the Firebase ID token and creates/returns the MongoDB user record.
router.post('/sync', syncUser);

module.exports = router;
