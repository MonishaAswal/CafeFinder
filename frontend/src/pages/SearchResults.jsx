import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import CafeCard from '../components/CafeCard';
import MapView from '../components/MapView';
import FilterBar from '../components/FilterBar';
import { CafeGridSkeleton } from '../components/SkeletonLoader';
import { FiSearch, FiCompass, FiArrowLeft, FiList, FiMap } from 'react-icons/fi';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { cafes, loading, error, searchCafes, userCoords } = useCafes();

  const [showMapMobile, setShowMapMobile] = useState(false);
  const [activeCafeForMap, setActiveCafeForMap] = useState(null);

  // Trigger search whenever query changes
  useEffect(() => {
    if (query) {
      searchCafes(query);
    }
  }, [query, searchCafes]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header Section */}
      <div className="bg-coffee-100 dark:bg-dark-500 py-6 border-b border-coffee-200 dark:border-dark-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-bold text-coffee-700 dark:text-coffee-300 hover:text-coffee-950 dark:hover:text-white transition-colors mb-1"
          >
            <FiArrowLeft />
            <span>Back to Discovery</span>
          </Link>
          <h1 className="font-heading font-extrabold text-2xl text-coffee-950 dark:text-white">
            Search Results
          </h1>
          <p className="text-xs font-semibold text-dark-100 dark:text-coffee-300">
            Showing matches for keyword: <span className="text-coffee-800 dark:text-white">"{query}"</span>
          </p>
        </div>
      </div>

      {/* Main Grid View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Listings & Filters */}
          <div className="lg:col-span-2 space-y-6">
            <FilterBar />

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading font-bold text-lg text-coffee-950 dark:text-white">
                  Resulting Cafes ({cafes.length})
                </h2>
              </div>

              {loading ? (
                <CafeGridSkeleton count={3} />
              ) : error ? (
                <div className="glass-card rounded-2xl p-8 border border-red-200 text-center text-rose-600 text-sm font-semibold">
                  {error}
                </div>
              ) : cafes.length === 0 ? (
                <div className="glass-card rounded-3xl p-12 text-center border border-dashed border-coffee-300 dark:border-dark-300 max-w-lg mx-auto space-y-4 my-4">
                  <div className="w-12 h-12 rounded-2xl bg-coffee-100 dark:bg-dark-300 text-coffee-700 dark:text-coffee-200 flex items-center justify-center mx-auto text-xl shadow-sm">
                    <FiSearch />
                  </div>
                  <h2 className="font-heading font-bold text-lg text-coffee-950 dark:text-white">
                    No Cafes Found
                  </h2>
                  <p className="text-xs text-dark-100 dark:text-coffee-300 max-w-xs mx-auto leading-relaxed">
                    We couldn't find any cafes matching "{query}". Try checking for spelling errors, searching for cities like "San Francisco", or typing broader keywords like "drip" or "roasters".
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-coffee-700 hover:bg-coffee-600 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
                  >
                    <FiCompass />
                    <span>Explore All Cafes</span>
                  </Link>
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

          {/* Right Sticky Map */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24 h-[calc(100vh-210px)] min-h-[450px]">
            <MapView
              cafes={cafes}
              selectedCafe={activeCafeForMap}
              userCoords={userCoords}
            />
          </div>

        </div>
      </main>

      {/* Mobile Map FAB */}
      <button
        onClick={() => setShowMapMobile(!showMapMobile)}
        className="fixed bottom-6 right-6 z-45 lg:hidden flex items-center gap-2 px-5 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 text-white shadow-xl hover:scale-105 active:scale-95 transition-all text-sm font-bold"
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

      {/* Mobile Map view Modal */}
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

export default SearchResults;
