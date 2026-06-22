const admin = require('firebase-admin');

// Only initialize once (guard against hot-reload double-init)
if (!admin.apps.length) {
  const projectId     = process.env.FIREBASE_PROJECT_ID;
  const clientEmail   = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey    = process.env.FIREBASE_PRIVATE_KEY
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')  // fix escaped newlines from .env
    : undefined;

  if (!projectId || !clientEmail || !privateKey) {
    console.warn(
      '[Firebase Admin] One or more FIREBASE_* env vars are missing.\n' +
      'Token verification will fail. Add FIREBASE_PROJECT_ID, ' +
      'FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to backend/.env'
    );
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
}

module.exports = admin;
