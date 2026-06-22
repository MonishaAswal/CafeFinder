import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiFrown } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 text-center bg-gradient-to-tr from-coffee-100 via-coffee-50 to-white dark:from-dark-900 dark:via-dark-900 dark:to-dark-800">
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/30 dark:border-white/5 shadow-xl max-w-md w-full space-y-6 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-coffee-100 dark:bg-dark-300 text-coffee-800 dark:text-coffee-200 flex items-center justify-center mx-auto text-3xl shadow-inner animate-bounce">
          <FiFrown />
        </div>
        
        <div className="space-y-2">
          <h1 className="font-heading font-extrabold text-4xl text-coffee-950 dark:text-white">
            404
          </h1>
          <h2 className="font-heading font-bold text-lg text-coffee-800 dark:text-coffee-200">
            Page Not Found
          </h2>
          <p className="text-xs text-dark-100 dark:text-coffee-300 max-w-xs mx-auto leading-relaxed">
            Oops! The cup is empty. The page you are looking for has either been moved, deleted, or does not exist.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          <FiHome />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
