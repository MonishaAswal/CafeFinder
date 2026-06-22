import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCafes } from '../context/CafeContext';
import { useToast } from './Toast';
import { FiStar, FiHeart, FiMapPin, FiClock } from 'react-icons/fi';

const CafeCard = ({ cafe }) => {
  const { toggleFavorite, isFavorited } = useCafes();
  const { showToast } = useToast();
  const [favLoading, setFavLoading] = useState(false);

  const favorited = isFavorited(cafe._id);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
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

  // Convert priceLevel to dollar signs
  const renderPrice = (level) => {
    return '$'.repeat(level);
  };

  return (
    <div className="group glass-card rounded-2xl overflow-hidden border border-white/20 dark:border-white/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full animate-fade-in">
      {/* Card Header (Image & Badge) */}
      <div className="relative h-48 overflow-hidden bg-coffee-100 dark:bg-dark-500">
        <img
          src={cafe.image}
          alt={cafe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Open/Closed status badge */}
        <span
          className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full shadow-md ${
            cafe.openNow
              ? 'bg-emerald-500 text-white'
              : 'bg-rose-500 text-white'
          }`}
        >
          {cafe.openNow ? 'Open Now' : 'Closed'}
        </span>

        {/* Favorite button */}
        <button
          onClick={handleFavoriteClick}
          disabled={favLoading}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-dark-400/90 text-dark-300 dark:text-coffee-100 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300 z-10 disabled:opacity-50"
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <FiHeart
            className={`text-lg transition-colors ${
              favorited
                ? 'fill-rose-500 text-rose-500'
                : 'text-dark-300 dark:text-coffee-200 group-hover:text-rose-500'
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-heading font-bold text-lg text-coffee-950 dark:text-coffee-100 line-clamp-1 group-hover:text-coffee-700 dark:group-hover:text-coffee-400 transition-colors">
            {cafe.name}
          </h3>
          <span className="text-xs font-bold text-coffee-500 dark:text-coffee-400 bg-coffee-100/50 dark:bg-dark-300/50 px-2 py-0.5 rounded">
            {renderPrice(cafe.priceLevel)}
          </span>
        </div>

        {/* Address */}
        <div className="flex items-center gap-1.5 text-xs text-dark-100 dark:text-coffee-300 mb-3">
          <FiMapPin className="flex-shrink-0 text-coffee-600 dark:text-coffee-400" />
          <span className="line-clamp-1">{cafe.address}</span>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5 text-amber-500">
            <FiStar className="fill-amber-500" />
            <span className="text-sm font-bold text-coffee-950 dark:text-coffee-100">
              {cafe.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-xs text-dark-100 dark:text-coffee-300">
            ({cafe.totalReviews} {cafe.totalReviews === 1 ? 'review' : 'reviews'})
          </span>
        </div>

        {/* Footer (Distance & CTA button) */}
        <div className="mt-auto pt-4 border-t border-coffee-100 dark:border-dark-300 flex justify-between items-center">
          <div className="text-xs font-semibold text-coffee-600 dark:text-coffee-400 flex items-center gap-1">
            {cafe.distance !== null ? (
              <>
                <FiMapPin />
                <span>{cafe.distance} km away</span>
              </>
            ) : (
              <span className="text-dark-100 dark:text-coffee-300">Coords: {cafe.latitude.toFixed(2)}, {cafe.longitude.toFixed(2)}</span>
            )}
          </div>
          <Link
            to={`/cafes/${cafe._id}`}
            className="px-4 py-2 text-xs font-semibold text-white bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 rounded-lg shadow-sm transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CafeCard;
