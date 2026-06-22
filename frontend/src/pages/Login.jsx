import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { FiMail, FiLock, FiLogIn, FiCoffee } from 'react-icons/fi';

const Login = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect to page requested before login or root
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please fill in all fields', 'warning');
      return;
    }

    setLoading(true);
    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      showToast('Welcome back! Login successful.', 'success');
      navigate(from, { replace: true });
    } else {
      showToast(res.message, 'error');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12 bg-gradient-to-tr from-coffee-100 via-coffee-50 to-white dark:from-dark-900 dark:via-dark-900 dark:to-dark-800 relative overflow-hidden">
      {/* Background Decoratives */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-coffee-200/20 dark:bg-coffee-950/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-coffee-300/20 dark:bg-coffee-800/10 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Form Container */}
        <div className="glass-card rounded-3xl p-8 border border-white/30 dark:border-white/5 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex w-12 h-12 rounded-2xl bg-coffee-700 text-white items-center justify-center shadow-lg shadow-coffee-700/25 mb-2">
              <FiCoffee className="text-2xl" />
            </div>
            <h2 className="font-heading font-extrabold text-2xl text-coffee-950 dark:text-white">
              Welcome Back
            </h2>
            <p className="text-xs font-semibold text-dark-100 dark:text-coffee-300">
              Sign in to save your favorite cafes and write reviews
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
                Email Address
              </label>
              <div className="relative flex items-center bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl focus-within:ring-2 focus-within:ring-coffee-600 transition-all">
                <FiMail className="absolute left-4 text-coffee-600 dark:text-coffee-400 text-lg" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full bg-transparent border-none outline-none pl-12 pr-4 py-3.5 text-sm text-coffee-950 dark:text-coffee-100 placeholder-dark-100/50 dark:placeholder-coffee-300/30"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
                Password
              </label>
              <div className="relative flex items-center bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl focus-within:ring-2 focus-within:ring-coffee-600 transition-all">
                <FiLock className="absolute left-4 text-coffee-600 dark:text-coffee-400 text-lg" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent border-none outline-none pl-12 pr-4 py-3.5 text-sm text-coffee-950 dark:text-coffee-100 placeholder-dark-100/50 dark:placeholder-coffee-300/30"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-coffee-700/20 dark:shadow-none hover:shadow-xl transition-all disabled:opacity-50"
            >
              <FiLogIn />
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            </button>
          </form>

          {/* Form Footer */}
          <div className="text-center pt-2 border-t border-coffee-100 dark:border-dark-400 text-xs font-semibold text-dark-100 dark:text-coffee-300">
            <span>Don't have an account? </span>
            <Link
              to="/register"
              className="text-coffee-700 dark:text-coffee-400 hover:underline font-bold"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
