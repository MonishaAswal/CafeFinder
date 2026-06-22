const admin = require('../config/firebaseAdmin');
const User  = require('../models/User');

// Protect routes — verify Firebase ID Token sent as Bearer header
const protect = async (req, res, next) => {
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
      .json({ success: false, message: 'Not authorized — no token provided' });
  }

  try {
    // Verify the Firebase ID Token
    const decoded = await admin.auth().verifyIdToken(token);

    // Find the corresponding MongoDB user record by Firebase UID
    const user = await User.findOne({ firebaseUid: decoded.uid });

    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          'User record not found. Please call /api/auth/sync first to register your account.',
      });
    }

    req.user       = user;          // MongoDB document
    req.firebaseUid = decoded.uid;  // raw Firebase UID (handy shortcut)
    next();
  } catch (error) {
    console.error('[Auth Middleware] Token verification failed:', error.message);

    if (error.code === 'auth/id-token-expired') {
      return res
        .status(401)
        .json({ success: false, message: 'Session expired — please sign in again' });
    }

    return res
      .status(401)
      .json({ success: false, message: 'Not authorized — invalid token' });
  }
};

module.exports = { protect };
