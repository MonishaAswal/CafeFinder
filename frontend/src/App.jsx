import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CafeDetails from './pages/CafeDetails';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import SearchResults from './pages/SearchResults';
import NotFound from './pages/NotFound';
import { FiHeart, FiCoffee } from 'react-icons/fi';

// Protected Route wrapper component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-coffee-50 dark:bg-dark-900">
        <div className="w-10 h-10 border-4 border-coffee-700 dark:border-coffee-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page while saving the attempt URL
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Pages router */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cafes/:id" element={<CafeDetails />} />
          <Route path="/search" element={<SearchResults />} />
          
          {/* Private/Protected routes */}
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Modern footer */}
      <footer className="bg-coffee-950 text-coffee-200 border-t border-coffee-900 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-coffee-700 flex items-center justify-center text-white text-sm">
              <FiCoffee />
            </div>
            <span className="font-heading font-extrabold text-sm tracking-wider text-white">
              CafeFinder
            </span>
          </div>
          <p className="text-[11px] text-coffee-400 font-medium">
            &copy; {new Date().getFullYear()} CafeFinder Inc. All rights reserved. Created with love, beans, and hot water.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
