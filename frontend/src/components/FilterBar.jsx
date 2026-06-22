import React from 'react';
import { useCafes } from '../context/CafeContext';
import { FiSliders, FiClock, FiStar, FiMap, FiDollarSign } from 'react-icons/fi';

const FilterBar = () => {
  const { filters, setFilters, userCoords, fetchCafes } = useCafes();

  const handleFilterChange = (key, value) => {
    const updatedFilters = {
      ...filters,
      [key]: value
    };
    setFilters(updatedFilters);
    fetchCafes(updatedFilters);
  };

  const handleResetFilters = () => {
    const reset = {
      rating: '',
      priceLevel: '',
      openNow: false,
      sortBy: '',
      maxDistance: ''
    };
    setFilters(reset);
    fetchCafes(reset);
  };

  const hasActiveFilters = Object.values(filters).some(val => val !== '' && val !== false);

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 dark:border-white/5 shadow-sm space-y-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-coffee-100 dark:border-dark-400 pb-3">
        <div className="flex items-center gap-2 font-heading font-bold text-coffee-950 dark:text-white">
          <FiSliders className="text-coffee-600 dark:text-coffee-400" />
          <span>Filter & Sort Cafes</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline text-left self-start sm:self-auto"
          >
            Clear All Filters
          </button>
        )}
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {/* Rating Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300 flex items-center gap-1">
            <FiStar className="text-amber-500" /> Rating
          </label>
          <select
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
            className="w-full bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl px-3 py-2 text-xs font-semibold text-coffee-950 dark:text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-600 transition-all"
          >
            <option value="">All Ratings</option>
            <option value="4.0">4.0+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.7">4.7+ Stars</option>
          </select>
        </div>

        {/* Price Level Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300 flex items-center gap-1">
            <FiDollarSign className="text-coffee-600 dark:text-coffee-400" /> Price
          </label>
          <select
            value={filters.priceLevel}
            onChange={(e) => handleFilterChange('priceLevel', e.target.value)}
            className="w-full bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl px-3 py-2 text-xs font-semibold text-coffee-950 dark:text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-600 transition-all"
          >
            <option value="">All Prices</option>
            <option value="1">$ (Budget)</option>
            <option value="2">$$ (Moderate)</option>
            <option value="3">$$$ (Spendy)</option>
            <option value="4">$$$$ (Luxury)</option>
          </select>
        </div>

        {/* Distance Filter (Requires GPS coords) */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300 flex items-center gap-1">
            <FiMap className="text-coffee-600 dark:text-coffee-400" /> Distance
          </label>
          <select
            value={filters.maxDistance}
            disabled={!userCoords}
            onChange={(e) => handleFilterChange('maxDistance', e.target.value)}
            className="w-full bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl px-3 py-2 text-xs font-semibold text-coffee-950 dark:text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {!userCoords ? (
              <option value="">Enable GPS...</option>
            ) : (
              <>
                <option value="">Any Distance</option>
                <option value="1">Within 1 km</option>
                <option value="2">Within 2 km</option>
                <option value="5">Within 5 km</option>
                <option value="10">Within 10 km</option>
              </>
            )}
          </select>
        </div>

        {/* Sort By Parameter */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl px-3 py-2 text-xs font-semibold text-coffee-950 dark:text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-600 transition-all"
          >
            <option value="">Default Relevance</option>
            <option value="rating">Highest Rated</option>
            <option value="popular">Most Popular</option>
            <option value="recent">Recently Added</option>
            {userCoords && <option value="distance">Nearest to Me</option>}
          </select>
        </div>

        {/* Open Now Toggle */}
        <div className="flex items-center gap-3 pt-4 sm:pt-0 self-center md:justify-self-center select-none col-span-2 md:col-span-1">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={filters.openNow}
              onChange={(e) => handleFilterChange('openNow', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-coffee-200 dark:bg-dark-300 rounded-full peer peer-focus:ring-2 peer-focus:ring-coffee-700 dark:peer-focus:ring-coffee-500 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
            <span className="ml-2 text-xs font-bold text-coffee-950 dark:text-coffee-100 flex items-center gap-1">
              <FiClock className={filters.openNow ? 'text-emerald-500' : 'text-coffee-600'} /> Open Now
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
