import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import API from '../services/api';
import { useAuth } from './AuthContext';

const CafeContext = createContext();

export const CafeProvider = ({ children }) => {
  const { isAuthenticated, refreshProfile } = useAuth();
  const [cafes, setCafes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentCafe, setCurrentCafe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favoritesLoading, setFavoritesLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Geolocation state
  const [userCoords, setUserCoords] = useState(null);

  // Filters State
  const [filters, setFilters] = useState({
    rating: '',
    priceLevel: '',
    openNow: false,
    sortBy: '',
    maxDistance: '' // distance in km
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all cafes based on current filters and location
  const fetchCafes = useCallback(async (customFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (customFilters.rating) params.rating = customFilters.rating;
      if (customFilters.priceLevel) params.priceLevel = customFilters.priceLevel;
      if (customFilters.openNow) params.openNow = customFilters.openNow;
      if (customFilters.sortBy) params.sortBy = customFilters.sortBy;
      if (customFilters.maxDistance) params.maxDistance = customFilters.maxDistance;
      
      // Inject user coords if available
      if (userCoords) {
        params.userLat = userCoords.latitude;
        params.userLng = userCoords.longitude;
      }

      const res = await API.get('/api/cafes', { params });
      if (res.data && res.data.success) {
        setCafes(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching cafes:', err);
      setError(err.response?.data?.message || 'Failed to fetch cafes');
    } finally {
      setLoading(false);
    }
  }, [filters, userCoords]);

  // Search cafes
  const executeSearch = useCallback(async (query) => {
    if (!query) {
      setSearchQuery('');
      fetchCafes();
      return;
    }
    setLoading(true);
    setError(null);
    setSearchQuery(query);
    try {
      const params = { q: query };
      if (userCoords) {
        params.userLat = userCoords.latitude;
        params.userLng = userCoords.longitude;
      }
      const res = await API.get('/api/cafes/search', { params });
      if (res.data && res.data.success) {
        setCafes(res.data.data);
      }
    } catch (err) {
      console.error('Error searching cafes:', err);
      setError(err.response?.data?.message || 'Failed to search cafes');
    } finally {
      setLoading(false);
    }
  }, [userCoords, fetchCafes]);

  // Fetch single cafe details
  const fetchCafeById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (userCoords) {
        params.userLat = userCoords.latitude;
        params.userLng = userCoords.longitude;
      }
      const res = await API.get(`/api/cafes/${id}`, { params });
      if (res.data && res.data.success) {
        setCurrentCafe(res.data.data);
        return res.data.data;
      }
    } catch (err) {
      console.error(`Error fetching cafe ${id}:`, err);
      setError(err.response?.data?.message || 'Failed to load cafe details');
    } finally {
      setLoading(false);
    }
    return null;
  }, [userCoords]);

  // Fetch favorites
  const fetchFavorites = useCallback(async () => {
    if (!isAuthenticated) return;
    setFavoritesLoading(true);
    try {
      const res = await API.get('/api/favorites');
      if (res.data && res.data.success) {
        setFavorites(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching favorites:', err);
    } finally {
      setFavoritesLoading(false);
    }
  }, [isAuthenticated]);

  // Toggle favorite status of a cafe
  const toggleFavorite = async (cafeId) => {
    if (!isAuthenticated) {
      return { success: false, message: 'Please log in to add favorites.' };
    }
    try {
      const isFav = favorites.some(fav => fav._id === cafeId || fav === cafeId);
      if (isFav) {
        // Remove favorite
        await API.delete('/api/favorites/remove', { data: { cafeId } });
        setFavorites(prev => prev.filter(fav => (fav._id || fav) !== cafeId));
      } else {
        // Add favorite
        await API.post('/api/favorites/add', { cafeId });
        // Refetch favorites to get full details populated
        await fetchFavorites();
      }
      await refreshProfile(); // Refresh profile stats
      return { success: true, isFavorited: !isFav };
    } catch (err) {
      console.error('Error toggling favorite:', err);
      return { success: false, message: err.response?.data?.message || 'Action failed' };
    }
  };

  // Add review
  const addReview = async (cafeId, rating, reviewText) => {
    if (!isAuthenticated) return { success: false, message: 'Must be logged in' };
    try {
      const res = await API.post('/api/reviews', { cafeId, rating, reviewText });
      if (res.data && res.data.success) {
        // Refresh details page if currently viewed
        if (currentCafe && currentCafe._id === cafeId) {
          fetchCafeById(cafeId);
        }
        fetchCafes(); // Update average ratings in list view
        refreshProfile(); // Update profile stats
        return { success: true };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Review failed' };
    }
  };

  // Update review
  const updateReview = async (reviewId, cafeId, rating, reviewText) => {
    if (!isAuthenticated) return { success: false, message: 'Must be logged in' };
    try {
      const res = await API.put(`/api/reviews/${reviewId}`, { rating, reviewText });
      if (res.data && res.data.success) {
        if (currentCafe && currentCafe._id === cafeId) {
          fetchCafeById(cafeId);
        }
        fetchCafes();
        return { success: true };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Edit failed' };
    }
  };

  // Delete review
  const deleteReview = async (reviewId, cafeId) => {
    if (!isAuthenticated) return { success: false, message: 'Must be logged in' };
    try {
      const res = await API.delete(`/api/reviews/${reviewId}`);
      if (res.data && res.data.success) {
        if (currentCafe && currentCafe._id === cafeId) {
          fetchCafeById(cafeId);
        }
        fetchCafes();
        refreshProfile();
        return { success: true };
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Deletion failed' };
    }
  };

  // Load favorites when user logs in
  useEffect(() => {
    if (isAuthenticated) {
      fetchFavorites();
    } else {
      setFavorites([]);
    }
  }, [isAuthenticated, fetchFavorites]);

  // Load cafes on initial mount and when user coordinates change
  useEffect(() => {
    fetchCafes();
  }, [fetchCafes, userCoords]);

  return (
    <CafeContext.Provider
      value={{
        cafes,
        favorites,
        currentCafe,
        loading,
        favoritesLoading,
        error,
        userCoords,
        setUserCoords,
        filters,
        setFilters,
        searchQuery,
        setSearchQuery,
        fetchCafes,
        searchCafes: executeSearch,
        fetchCafeById,
        fetchFavorites,
        toggleFavorite,
        addReview,
        updateReview,
        deleteReview,
        isFavorited: (cafeId) => favorites.some(fav => (fav._id || fav) === cafeId)
      }}
    >
      {children}
    </CafeContext.Provider>
  );
};

export const useCafes = () => useContext(CafeContext);
export default CafeContext;
