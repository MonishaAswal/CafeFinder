import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import CafeCard from '../components/CafeCard';
import { CafeGridSkeleton } from '../components/SkeletonLoader';
import { FiHeart, FiCompass } from 'react-icons/fi';

const Favorites = () => {
  const { favorites, favoritesLoading, fetchFavorites } = useCafes();

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col gap-1 border-b border-coffee-100 dark:border-dark-400 pb-4">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-coffee-950 dark:text-white flex items-center gap-2">
          <FiHeart className="text-rose-600 fill-rose-600 animate-pulse" />
          <span>My Favorite Cafes</span>
        </h1>
        <p className="text-xs font-semibold text-dark-100 dark:text-coffee-300">
          Your saved coffee shops for quick reference and access
        </p>
      </div>

      {favoritesLoading ? (
        <CafeGridSkeleton count={3} />
      ) : favorites.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center border border-dashed border-coffee-300 dark:border-dark-300 max-w-xl mx-auto space-y-4 my-8">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 flex items-center justify-center mx-auto text-2xl shadow-sm">
            <FiHeart />
          </div>
          <h2 className="font-heading font-bold text-lg text-coffee-950 dark:text-white">
            No Favorites Saved Yet
          </h2>
          <p className="text-sm text-dark-100 dark:text-coffee-300 max-w-sm mx-auto">
            Explore cafes near you, discover new coffee spots, and tap the heart icon to save them to your list.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-coffee-700 hover:bg-coffee-600 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
          >
            <FiCompass />
            <span>Discover Cafes</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((cafe) => (
            <CafeCard key={cafe._id} cafe={cafe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
