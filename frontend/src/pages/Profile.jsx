import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FiUser, FiMail, FiCalendar, FiHeart, FiMessageSquare, FiExternalLink } from 'react-icons/fi';

const Profile = () => {
  const { user, refreshProfile, loading } = useAuth();

  useEffect(() => {
    refreshProfile();
  }, []);

  if (loading || !user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center animate-pulse space-y-4">
        <div className="w-20 h-20 rounded-full bg-coffee-200 dark:bg-dark-400 mx-auto"></div>
        <div className="h-6 bg-coffee-200 dark:bg-dark-400 rounded w-1/3 mx-auto"></div>
        <div className="h-4 bg-coffee-200 dark:bg-dark-400 rounded w-1/4 mx-auto"></div>
      </div>
    );
  }

  // Format Join Date
  const joinDate = new Date(user.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Profile Overview Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5 shadow-md flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-coffee-100/30 dark:bg-dark-400/20 rounded-full -mr-16 -mt-16 pointer-events-none"></div>

        {/* User avatar/icon */}
        <div className="w-20 h-20 rounded-2xl bg-coffee-700 text-white flex items-center justify-center text-3xl font-bold shadow-md shadow-coffee-700/20 flex-shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>

        {/* User details */}
        <div className="space-y-2 flex-grow text-center md:text-left">
          <h1 className="font-heading font-extrabold text-2xl text-coffee-950 dark:text-white">
            {user.name}
          </h1>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-xs font-semibold text-dark-100 dark:text-coffee-300">
            <div className="flex items-center gap-1.5">
              <FiMail className="text-coffee-600 dark:text-coffee-400 text-sm" />
              <span>{user.email}</span>
            </div>
            <div className="hidden sm:block h-3 w-[1px] bg-coffee-200 dark:bg-dark-300"></div>
            <div className="flex items-center gap-1.5">
              <FiCalendar className="text-coffee-600 dark:text-coffee-400 text-sm" />
              <span>Joined {joinDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Favorite Cafes Count */}
        <div className="glass-card rounded-2xl p-5 border border-white/20 dark:border-white/5 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 flex items-center justify-center text-xl">
            <FiHeart className="fill-rose-500/10" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-coffee-950 dark:text-white">
              {user.favoritesCount || 0}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
              Saved Favorites
            </div>
          </div>
        </div>

        {/* Reviews Submitted Count */}
        <div className="glass-card rounded-2xl p-5 border border-white/20 dark:border-white/5 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center text-xl">
            <FiMessageSquare />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-coffee-950 dark:text-white">
              {user.reviewsCount || 0}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
              Reviews Submitted
            </div>
          </div>
        </div>
      </div>

      {/* Recent Favorites List */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/5 space-y-4">
        <h3 className="font-heading font-bold text-base text-coffee-950 dark:text-white border-b border-coffee-100 dark:border-dark-400 pb-2 flex items-center gap-2">
          <FiHeart className="text-rose-500" />
          <span>My Favorites Overview</span>
        </h3>

        {user.favorites && user.favorites.length === 0 ? (
          <p className="text-sm text-dark-100 dark:text-coffee-400 py-4 text-center">
            You haven't favorited any cafes yet.{' '}
            <Link to="/" className="text-coffee-700 dark:text-coffee-400 font-bold hover:underline">
              Find cafes now.
            </Link>
          </p>
        ) : (
          <div className="divide-y divide-coffee-100 dark:divide-dark-400">
            {user.favorites && user.favorites.slice(0, 5).map((cafe) => (
              <div key={cafe._id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0 gap-4">
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-coffee-950 dark:text-white truncate">
                    {cafe.name}
                  </h4>
                  <p className="text-xs text-dark-100 dark:text-coffee-400 truncate">
                    {cafe.address}
                  </p>
                </div>
                <Link
                  to={`/cafes/${cafe._id}`}
                  className="flex items-center gap-1 text-xs font-bold text-coffee-700 dark:text-coffee-400 hover:text-coffee-950 dark:hover:text-white flex-shrink-0"
                >
                  <span>Details</span>
                  <FiExternalLink />
                </Link>
              </div>
            ))}
            {user.favorites && user.favorites.length > 5 && (
              <div className="text-center pt-4">
                <Link
                  to="/favorites"
                  className="text-xs font-bold text-coffee-700 dark:text-coffee-400 hover:underline"
                >
                  View all favorites ({user.favorites.length})
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
