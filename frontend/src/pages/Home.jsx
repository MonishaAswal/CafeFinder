import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { useGeolocation } from '../hooks/useGeolocation';
import CafeCard from '../components/CafeCard';
import MapView from '../components/MapView';
import FilterBar from '../components/FilterBar';
import { CafeGridSkeleton } from '../components/SkeletonLoader';
import { FiSearch, FiMapPin, FiMap, FiList, FiCoffee } from 'react-icons/fi';
import { useToast } from '../components/Toast';

const Home = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    cafes,
    loading,
    error,
    userCoords,
    setUserCoords,
    fetchCafes,
    searchCafes
  } = useCafes();

  const [localSearch, setLocalSearch] = useState('');
  const [showMapMobile, setShowMapMobile] = useState(false);
  const [activeCafeForMap, setActiveCafeForMap] = useState(null);

  // Hook for Geolocation (don't request automatically to avoid blocking page load)
  const { coords, loading: geoLoading, error: geoError, getLocation } = useGeolocation(false);

  // Sync coords from geolocation hook to CafeContext
  useEffect(() => {
    if (coords) {
      setUserCoords(coords);
      showToast('Detected location! Showing nearby cafes.', 'success');
    }
  }, [coords, setUserCoords]);

  // Sync location errors
  useEffect(() => {
    if (geoError) {
      showToast(geoError, 'warning');
    }
  }, [geoError]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(localSearch)}`);
    } else {
      showToast('Please type a search term', 'warning');
    }
  };

  const handleLocateClick = () => {
    getLocation();
  };

  // Determine top rated cafes for featured list
  const featuredCafes = [...cafes]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Premium Hero Section */}
      <header className="relative py-20 md:py-28 bg-gradient-to-br from-coffee-950 via-coffee-900 to-coffee-800 text-white overflow-hidden">
        {/* Decorative coffee bean/ring vector shapes */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full border-[20px] border-coffee-200"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border-[40px] border-coffee-400 opacity-50"></div>
          <div className="absolute top-1/2 left-1/3 w-12 h-12 border-4 border-coffee-300 rotate-45"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-xs font-bold text-coffee-200 tracking-wider uppercase">
            <FiCoffee /> Discover your next favorite study spot
          </div>
          
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-none">
            Find the Perfect <span className="bg-gradient-to-r from-coffee-300 to-coffee-100 bg-clip-text text-transparent">Cafe</span> Near You
          </h1>
          
          <p className="text-base md:text-lg text-coffee-200 max-w-2xl mx-auto font-medium">
            Explore highly rated local coffee shops, view detailed menus and reviews, map routes, and keep a personal favorites collection.
          </p>

          {/* Search bar inside Hero */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 max-w-2xl mx-auto bg-white dark:bg-dark-600 p-2 rounded-2xl shadow-xl border border-white/20"
          >
            <div className="flex items-center gap-2 flex-grow px-2 md:px-3 text-dark-300 dark:text-coffee-300">
              <FiSearch className="text-xl text-coffee-700 dark:text-coffee-400" />
              <input
                type="text"
                placeholder="Search by cafe name, city, keyword..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-transparent text-sm md:text-base border-none outline-none text-dark-800 dark:text-white placeholder-dark-100/50 dark:placeholder-coffee-300/30"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 text-white text-xs md:text-sm font-bold rounded-xl shadow-md transition-colors"
            >
              Search
            </button>
          </form>

          {/* HTML5 Geolocation triggering button */}
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={handleLocateClick}
              disabled={geoLoading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white shadow-md transition-all active:scale-95 disabled:opacity-50"
            >
              <FiMapPin className={geoLoading ? 'animate-bounce' : ''} />
              <span>{geoLoading ? 'Finding you...' : userCoords ? 'GPS Active' : 'Locate Cafes Near Me'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout (Split List / Map Grid) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {/* Geolocation visual state indicator */}
        {userCoords && (
          <div className="bg-coffee-100 dark:bg-dark-400/30 border border-coffee-200 dark:border-dark-300 rounded-2xl p-4 text-xs font-semibold text-coffee-800 dark:text-coffee-300 flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Displaying cafes sorted by distance relative to your GPS coordinates: <strong className="text-coffee-950 dark:text-white">{userCoords.latitude.toFixed(4)}, {userCoords.longitude.toFixed(4)}</strong></span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Columns (Listings, Filters) */}
          <div className="lg:col-span-2 space-y-6">
            <FilterBar />

            {/* Cafe Listings grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading font-extrabold text-xl text-coffee-950 dark:text-white">
                  {userCoords ? 'Nearby Coffee Shops' : 'Featured Cafes'}
                </h2>
                <span className="text-xs font-bold text-coffee-600 dark:text-coffee-400 bg-coffee-100 dark:bg-dark-400 px-3 py-1 rounded-full">
                  {cafes.length} found
                </span>
              </div>

              {loading ? (
                <CafeGridSkeleton count={6} />
              ) : error ? (
                <div className="glass-card rounded-2xl p-8 border border-red-200 text-center text-rose-600 text-sm font-semibold">
                  {error}
                </div>
              ) : cafes.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center border border-dashed border-coffee-300 dark:border-dark-300 space-y-3">
                  <p className="text-base font-semibold text-coffee-800 dark:text-coffee-300">
                    No cafes match your current filter settings.
                  </p>
                  <button
                    onClick={() => fetchCafes({ rating: '', priceLevel: '', openNow: false, sortBy: '', maxDistance: '' })}
                    className="px-4 py-2 bg-coffee-700 text-white text-xs font-bold rounded-lg hover:bg-coffee-600"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cafes.map((cafe) => (
                    <div
                      key={cafe._id}
                      onMouseEnter={() => setActiveCafeForMap(cafe)}
                      onMouseLeave={() => setActiveCafeForMap(null)}
                    >
                      <CafeCard cafe={cafe} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column (Sticky Map for Desktop) */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24 h-[calc(100vh-140px)] min-h-[450px]">
            <MapView
              cafes={cafes}
              selectedCafe={activeCafeForMap}
              userCoords={userCoords}
            />
          </div>
        </div>
      </main>

      {/* Floating Action Button for Mobile Map/List toggle */}
      <button
        onClick={() => setShowMapMobile(!showMapMobile)}
        className="fixed bottom-6 right-6 z-40 lg:hidden flex items-center gap-2 px-5 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 text-white shadow-xl hover:scale-105 active:scale-95 transition-all text-sm font-bold"
      >
        {showMapMobile ? (
          <>
            <FiList /> <span>Show List</span>
          </>
        ) : (
          <>
            <FiMap /> <span>Show Map</span>
          </>
        )}
      </button>

      {/* Full screen Map Modal for mobile devices */}
      {showMapMobile && (
        <div className="fixed inset-0 top-16 z-30 lg:hidden bg-coffee-50 dark:bg-dark-900 animate-fade-in">
          <MapView
            cafes={cafes}
            selectedCafe={null}
            userCoords={userCoords}
          />
        </div>
      )}
    </div>
  );
};

export default Home;
