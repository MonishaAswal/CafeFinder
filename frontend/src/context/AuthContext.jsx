import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  auth,
  googleProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from '../config/firebase';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);   // MongoDB user record
  const [fbUser, setFbUser]   = useState(null);   // Firebase user object
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // ── Helper: sync Firebase user → MongoDB after any sign-in ────────────────
  const syncWithBackend = async (firebaseUser) => {
    if (!firebaseUser) return null;
    try {
      const token = await firebaseUser.getIdToken();
      const res   = await API.post(
        '/api/auth/sync',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data && res.data.success) {
        setUser(res.data);
        return res.data;
      }
    } catch (err) {
      console.error('[AuthContext] Backend sync failed:', err.message);
    }
    return null;
  };

  // ── Listen to Firebase auth state changes ─────────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFbUser(firebaseUser);
      if (firebaseUser) {
        await syncWithBackend(firebaseUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // ── Register with Email & Password ────────────────────────────────────────
  const register = async (name, email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Set the display name on the Firebase profile
      await updateProfile(cred.user, { displayName: name });
      // Force token refresh so the new displayName is in the next token
      await cred.user.getIdToken(true);
      await syncWithBackend(cred.user);
      return { success: true };
    } catch (err) {
      const msg = friendlyError(err.code);
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // ── Sign In with Email & Password ─────────────────────────────────────────
  const login = async (email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await syncWithBackend(cred.user);
      return { success: true };
    } catch (err) {
      const msg = friendlyError(err.code);
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // ── Sign In with Google Popup ─────────────────────────────────────────────
  const loginWithGoogle = async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncWithBackend(result.user);
      return { success: true };
    } catch (err) {
      // User closed the popup — not a real error
      if (err.code === 'auth/popup-closed-by-user') {
        setLoading(false);
        return { success: false, message: 'Sign-in cancelled' };
      }
      const msg = friendlyError(err.code);
      setAuthError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // ── Sign Out ──────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setFbUser(null);
    } catch (err) {
      console.error('[AuthContext] Logout error:', err.message);
    }
  };

  // ── Refresh MongoDB profile (e.g. after adding a review) ─────────────────
  const refreshProfile = async () => {
    if (!fbUser) return;
    try {
      const res = await API.get('/api/users/profile');
      if (res.data && res.data.success) {
        setUser(res.data);
      }
    } catch (err) {
      console.error('[AuthContext] Profile refresh error:', err.message);
    }
  };

  // ── Map Firebase error codes → user-friendly messages ────────────────────
  const friendlyError = (code) => {
    const map = {
      'auth/email-already-in-use'  : 'This email is already registered.',
      'auth/invalid-email'         : 'Please enter a valid email address.',
      'auth/weak-password'         : 'Password must be at least 6 characters.',
      'auth/user-not-found'        : 'No account found with this email.',
      'auth/wrong-password'        : 'Incorrect password. Please try again.',
      'auth/invalid-credential'    : 'Invalid email or password.',
      'auth/too-many-requests'     : 'Too many attempts. Please wait and try again.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'auth/popup-blocked'         : 'Popup was blocked. Please allow popups for this site.',
    };
    return map[code] || 'Authentication failed. Please try again.';
  };

  return (
    <AuthContext.Provider
      value={{
        user,          // MongoDB record (name, email, favorites, etc.)
        fbUser,        // Firebase user object (uid, photoURL, etc.)
        loading,
        authError,
        register,
        login,
        loginWithGoogle,
        logout,
        refreshProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
