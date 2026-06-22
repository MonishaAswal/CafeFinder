import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { useToast } from '../components/Toast';
import ReviewSection from '../components/ReviewSection';
import MapView from '../components/MapView';
import { CafeDetailsSkeleton } from '../components/SkeletonLoader';
import {
  FiHeart,
  FiMapPin,
  FiClock,
  FiPhone,
  FiGlobe,
  FiStar,
  FiArrowLeft,
  FiCompass
} from 'react-icons/fi';

const CafeDetails = () => {
  const { id } = useParams();
  const { fetchCafeById, toggleFavorite, isFavorited, userCoords } = useCafes();
  const { showToast } = useToast();

  const [cafe, setCafe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favLoading, setFavLoading] = useState(false);

  useEffect(() => {
    const loadCafeDetails = async () => {
      setLoading(true);
      const data = await fetchCafeById(id);
      if (data) {
        setCafe(data);
      }
      setLoading(false);
    };
    loadCafeDetails();
  }, [id, fetchCafeById]);

  if (loading) {
    return <CafeDetailsSkeleton />;
  }

  if (!cafe) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-heading font-extrabold text-2xl text-coffee-950 dark:text-white">
          Cafe Not Found
        </h2>
        <p className="text-dark-100 dark:text-coffee-300">
          The cafe you are looking for does not exist or may have been removed.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 bg-coffee-700 hover:bg-coffee-600 text-white font-bold rounded-xl transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  const favorited = isFavorited(cafe._id);

  const handleFavoriteToggle = async () => {
    setFavLoading(true);
    const result = await toggleFavorite(cafe._id);
    setFavLoading(false);

    if (result.success) {
      showToast(
        result.isFavorited ? 'Added to favorites' : 'Removed from favorites',
        'success'
      );
    } else {
      showToast(result.message, 'warning');
    }
  };

  const renderPriceSymbols = (level) => {
    return '$'.repeat(level);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-coffee-700 dark:text-coffee-300 hover:text-coffee-950 dark:hover:text-white transition-colors"
      >
        <FiArrowLeft />
        <span>Back to Discovery</span>
      </Link>

      {/* Hero Block (Image & Basic Details Card) */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg bg-coffee-950 text-white min-h-[300px] md:min-h-[350px] flex items-end">
        {/* Banner Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src={cafe.image}
            alt={cafe.name}
            className="w-full h-full object-cover opacity-60"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-950 via-coffee-950/40 to-transparent"></div>
        </div>

        {/* Hero Details Overlay */}
        <div className="relative z-10 p-6 sm:p-8 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-3 flex-wrap">
              <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                cafe.openNow ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
              }`}>
                {cafe.openNow ? 'Open Now' : 'Closed'}
              </span>
              <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-coffee-200">
                Price: {renderPriceSymbols(cafe.priceLevel)}
              </span>
            </div>
            
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight">
              {cafe.name}
            </h1>

            <div className="flex items-center gap-1.5 text-sm text-coffee-200">
              <FiMapPin className="text-coffee-400" />
              <span>{cafe.address}</span>
            </div>

            {/* Ratings Summary */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-amber-400">
                <FiStar className="fill-amber-400 text-base" />
                <span className="text-base font-bold text-white">
                  {cafe.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-xs text-coffee-300">
                ({cafe.totalReviews} customer {cafe.totalReviews === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          </div>

          {/* Save to Favorites CTA */}
          <button
            onClick={handleFavoriteToggle}
            disabled={favLoading}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl text-xs font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 ${
              favorited
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20'
                : 'bg-white hover:bg-coffee-100 text-coffee-950 shadow-black/10'
            }`}
          >
            <FiHeart className={favorited ? 'fill-white' : ''} />
            <span>{favorited ? 'Saved to Favorites' : 'Save to Favorites'}</span>
          </button>
        </div>
      </div>

      {/* Split details body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (About & Review section) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* About Cafe Section */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5 space-y-4">
            <h3 className="font-heading font-bold text-lg text-coffee-950 dark:text-white">
              About {cafe.name}
            </h3>
            <p className="text-sm sm:text-base text-coffee-900 dark:text-coffee-200 leading-relaxed">
              {cafe.description}
            </p>
          </div>

          {/* Customer Reviews Section */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5">
            <ReviewSection cafeId={cafe._id} />
          </div>

        </div>

        {/* Right Column (Hours, Contact, Map sidebar) */}
        <div className="space-y-6">
          
          {/* Contact Details Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/20 dark:border-white/5 space-y-4">
            <h3 className="font-heading font-bold text-base text-coffee-950 dark:text-white border-b border-coffee-100 dark:border-dark-400 pb-2">
              Cafe Information
            </h3>
            
            <div className="space-y-3.5 text-xs sm:text-sm text-coffee-900 dark:text-coffee-200">
              {/* Phone */}
              <div className="flex items-center gap-3">
                <FiPhone className="text-coffee-600 dark:text-coffee-400 text-base flex-shrink-0" />
                <span>{cafe.phone || 'No phone number available'}</span>
              </div>
              
              {/* Website */}
              <div className="flex items-center gap-3">
                <FiGlobe className="text-coffee-600 dark:text-coffee-400 text-base flex-shrink-0" />
                {cafe.website && cafe.website !== 'N/A' ? (
                  <a
                    href={cafe.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-coffee-700 dark:text-coffee-400 hover:underline font-bold"
                  >
                    Visit Website
                  </a>
                ) : (
                  <span>No website available</span>
                )}
              </div>

              {/* Distance relative to user */}
              {cafe.distance !== null && (
                <div className="flex items-center gap-3 font-semibold text-coffee-700 dark:text-coffee-400">
                  <FiCompass className="text-base flex-shrink-0" />
                  <span>Located {cafe.distance} km from you</span>
                </div>
              )}
            </div>
          </div>

          {/* Hours Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/20 dark:border-white/5 space-y-4">
            <h3 className="font-heading font-bold text-base text-coffee-950 dark:text-white border-b border-coffee-100 dark:border-dark-400 pb-2">
              Opening Hours
            </h3>
            <div className="space-y-2">
              {cafe.openingHours && cafe.openingHours.map((hours, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-coffee-900 dark:text-coffee-200 leading-tight">
                  <FiClock className="text-coffee-600 dark:text-coffee-400 text-sm mt-0.5 flex-shrink-0" />
                  <span>{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Mini Map */}
          <div className="glass-card rounded-3xl p-3 border border-white/20 dark:border-white/5 h-64 shadow-md">
            <MapView
              cafes={[cafe]}
              selectedCafe={cafe}
              userCoords={userCoords}
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default CafeDetails;
