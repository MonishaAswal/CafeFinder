import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCafes } from '../context/CafeContext';
import { useToast } from './Toast';
import API from '../services/api';
import { FiStar, FiEdit2, FiTrash2, FiMessageSquare, FiSend, FiX } from 'react-icons/fi';

const ReviewSection = ({ cafeId }) => {
  const { user, isAuthenticated } = useAuth();
  const { addReview, updateReview, deleteReview } = useCafes();
  const { showToast } = useToast();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Fetch reviews for this cafe
  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get(`/api/reviews/${cafeId}`);
      if (res.data && res.data.success) {
        setReviews(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  }, [cafeId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // Check if user has already reviewed
  const userReview = isAuthenticated && reviews.find(r => r.userId?._id === user?._id || r.userId === user?._id);

  // Set form for editing
  const handleEditClick = (review) => {
    setIsEditing(true);
    setEditingReviewId(review._id);
    setRating(review.rating);
    setReviewText(review.reviewText);
    // Scroll to form
    const formElement = document.getElementById('review-form-anchor');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingReviewId(null);
    setRating(5);
    setReviewText('');
  };

  // Submit new or edited review
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      showToast('Please add some review text', 'warning');
      return;
    }
    setSubmitting(true);

    let result;
    if (isEditing) {
      result = await updateReview(editingReviewId, cafeId, rating, reviewText);
    } else {
      result = await addReview(cafeId, rating, reviewText);
    }

    setSubmitting(false);

    if (result.success) {
      showToast(isEditing ? 'Review updated' : 'Review submitted', 'success');
      handleCancelEdit();
      fetchReviews();
    } else {
      showToast(result.message, 'error');
    }
  };

  // Delete review
  const handleDeleteClick = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete your review?')) {
      const result = await deleteReview(reviewId, cafeId);
      if (result.success) {
        showToast('Review deleted', 'success');
        fetchReviews();
      } else {
        showToast(result.message, 'error');
      }
    }
  };

  const renderStarsSelector = () => {
    return (
      <div className="flex items-center gap-1.5 py-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="text-2xl transition-all duration-150 transform hover:scale-110 focus:outline-none"
            aria-label={`Rate ${star} stars`}
          >
            <FiStar
              className={`${
                (hoverRating || rating) >= star
                  ? 'fill-amber-500 text-amber-500'
                  : 'text-coffee-300 dark:text-dark-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const renderStars = (count) => {
    return (
      <div className="flex gap-0.5 text-xs text-amber-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <FiStar
            key={index}
            className={`${index < count ? 'fill-amber-500' : 'text-coffee-200 dark:text-dark-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-coffee-100 dark:border-dark-400 pb-3">
        <FiMessageSquare className="text-coffee-600 dark:text-coffee-400 text-lg" />
        <h3 className="font-heading font-bold text-lg text-coffee-950 dark:text-white">
          Customer Reviews ({reviews.length})
        </h3>
      </div>

      {/* Write/Edit Review Form */}
      <div id="review-form-anchor" className="scroll-mt-24">
        {isAuthenticated ? (
          (!userReview || isEditing) ? (
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 border border-white/20 dark:border-white/5 space-y-4">
              <h4 className="font-heading font-bold text-sm text-coffee-950 dark:text-white">
                {isEditing ? '✏️ Edit Your Review' : '✍️ Write a Review'}
              </h4>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
                  Select Star Rating
                </label>
                {renderStarsSelector()}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-dark-100 dark:text-coffee-300">
                  Your Review text
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience at this cafe..."
                  rows="4"
                  required
                  className="w-full bg-coffee-100 dark:bg-dark-400 border border-coffee-200 dark:border-dark-300 rounded-xl px-4 py-3 text-sm text-coffee-950 dark:text-coffee-100 placeholder-dark-100/50 dark:placeholder-coffee-300/30 focus:outline-none focus:ring-2 focus:ring-coffee-600 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 shadow-md transition-colors disabled:opacity-50"
                >
                  <FiSend />
                  <span>{submitting ? 'Submitting...' : isEditing ? 'Save Changes' : 'Submit Review'}</span>
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-coffee-700 dark:text-coffee-300 border border-coffee-200 dark:border-dark-300 hover:bg-coffee-100 dark:hover:bg-dark-400 transition-colors"
                  >
                    <FiX />
                    <span>Cancel</span>
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div className="bg-emerald-50/55 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950/50 rounded-2xl p-4 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-4">
              <span>You have already submitted a review for this cafe. You can find it below to edit or delete it.</span>
              <button
                onClick={() => handleEditClick(userReview)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors"
              >
                <FiEdit2 /> Edit
              </button>
            </div>
          )
        ) : (
          <div className="glass-card rounded-2xl p-5 border border-dashed border-coffee-300 dark:border-dark-300 text-center space-y-3">
            <p className="text-sm font-semibold text-coffee-800 dark:text-coffee-300">
              Want to write a review? Log in to rate and share your experience.
            </p>
            <Link
              to="/login"
              className="inline-block px-5 py-2.5 bg-coffee-700 hover:bg-coffee-600 dark:bg-coffee-600 dark:hover:bg-coffee-500 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
            >
              Sign In to Review
            </Link>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-3">
            <div className="h-20 bg-coffee-200 dark:bg-dark-400 animate-pulse rounded-2xl"></div>
            <div className="h-20 bg-coffee-200 dark:bg-dark-400 animate-pulse rounded-2xl"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-8 text-sm text-dark-100 dark:text-coffee-400">
            No reviews yet. Be the first to share your thoughts!
          </div>
        ) : (
          reviews.map((review) => {
            const isOwner = isAuthenticated && (review.userId?._id === user?._id || review.userId === user?._id);
            return (
              <div
                key={review._id}
                className={`glass-card rounded-2xl p-4 sm:p-5 border border-white/20 dark:border-white/5 space-y-3 transition-shadow duration-300 ${
                  isOwner ? 'ring-2 ring-coffee-500/20 dark:ring-coffee-500/10' : ''
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-sm text-coffee-950 dark:text-white">
                        {review.userName || review.userId?.name || 'Anonymous User'}
                      </span>
                      {isOwner && (
                        <span className="px-2 py-0.5 rounded-full bg-coffee-100 dark:bg-dark-300 text-[10px] font-extrabold text-coffee-700 dark:text-coffee-300">
                          You
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-dark-100 dark:text-coffee-400">
                      {new Date(review.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  
                  {/* Rating display */}
                  {renderStars(review.rating)}
                </div>

                <p className="text-sm text-coffee-900 dark:text-coffee-200 whitespace-pre-line leading-relaxed">
                  {review.reviewText}
                </p>

                {/* Edit & Delete Action Panel for owner */}
                {isOwner && !isEditing && (
                  <div className="flex items-center gap-3 pt-2 border-t border-coffee-100 dark:border-dark-400 text-xs font-bold text-dark-100 dark:text-coffee-300">
                    <button
                      onClick={() => handleEditClick(review)}
                      className="flex items-center gap-1 hover:text-coffee-700 dark:hover:text-white transition-colors"
                    >
                      <FiEdit2 />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteClick(review._id)}
                      className="flex items-center gap-1 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                    >
                      <FiTrash2 />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
