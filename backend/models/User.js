const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  // Firebase UID — the primary identity key when using Firebase Auth
  firebaseUid: {
    type: String,
    unique: true,
    sparse: true, // allows null (for legacy users created before Firebase migration)
  },
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  photoURL: {
    type: String,     // populated from Firebase Google profile photo
    default: null
  },
  // Password is optional — Firebase users authenticate via Firebase tokens,
  // not passwords stored here. Only present for legacy local-auth accounts.
  password: {
    type: String,
    minlength: 6,
    select: false
  },
  favorites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cafe'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Only hash password if it was actually provided and modified
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match password (only used for legacy local-auth accounts)
UserSchema.methods.matchPassword = async function(enteredPassword) {
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
