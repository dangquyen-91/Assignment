import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { perfumeAPI } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { BentoCard } from '../../components/ui/bento-card';

const PerfumeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [perfume, setPerfume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState({ rating: 3, content: '' });
  const [editingComment, setEditingComment] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [actionError, setActionError] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const [productDeleted, setProductDeleted] = useState(false);

  // Handle 404 - product was deleted
  const handleProductNotFound = () => {
    setProductDeleted(true);
    setTimeout(() => {
      navigate('/perfumes');
    }, 3000);
  };

  // Handle 404 for comment - comment was deleted in another tab
  const handleCommentNotFound = () => {
    setEditingComment(null);
    setActionError('This comment no longer exists. It may have been deleted.');
    fetchPerfume(); // Refresh to get latest data
  };

  // Check if 404 is for product or comment
  const handle404Error = (err) => {
    const message = err.response?.data?.message?.toLowerCase() || '';
    if (message.includes('comment')) {
      handleCommentNotFound();
    } else {
      handleProductNotFound();
    }
  };

  const fetchPerfume = async () => {
    try {
      const response = await perfumeAPI.getById(id);
      const newPerfume = response.data.data?.perfume;
      setPerfume(newPerfume);
      setError(''); // Clear any previous error

      // Check if comment being edited still exists
      if (editingComment && newPerfume) {
        const commentStillExists = newPerfume.comments?.some(c => c._id === editingComment._id);
        if (!commentStillExists) {
          setEditingComment(null);
          setActionError('The comment you were editing has been deleted.');
        }
      }
    } catch (err) {
      if (err.response?.status === 404) {
        handleProductNotFound();
      } else {
        setError(err.response?.data?.message || 'Failed to fetch perfume');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPerfume();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    setActionError('');

    if (comment.content.trim().length < 3) {
      setActionError('Review must be at least 3 characters');
      return;
    }

    try {
      await perfumeAPI.addComment(id, { ...comment, content: comment.content.trim() });
      setComment({ rating: 3, content: '' });
      fetchPerfume();
    } catch (err) {
      if (err.response?.status === 404) {
        handle404Error(err);
      } else {
        setActionError(err.response?.data?.message || 'Failed to add comment');
      }
    }
  };

  const handleUpdateComment = async (e) => {
    e.preventDefault();
    setActionError('');

    if (editingComment.content.trim().length < 3) {
      setActionError('Review must be at least 3 characters');
      return;
    }

    try {
      await perfumeAPI.updateComment(id, editingComment._id, {
        rating: editingComment.rating,
        content: editingComment.content.trim()
      });
      setEditingComment(null);
      fetchPerfume();
    } catch (err) {
      if (err.response?.status === 404) {
        handle404Error(err);
      } else {
        setActionError(err.response?.data?.message || 'Failed to update comment');
      }
    }
  };

  const handleDeleteComment = async (commentId) => {
    setActionError('');
    try {
      await perfumeAPI.deleteComment(id, commentId);
      setShowDeleteModal(null);
      fetchPerfume();
    } catch (err) {
      setShowDeleteModal(null);
      if (err.response?.status === 404) {
        handle404Error(err);
      } else {
        setActionError(err.response?.data?.message || 'Failed to delete comment');
      }
    }
  };

  const averageRating = perfume?.comments?.length
    ? (perfume.comments.reduce((sum, c) => sum + c.rating, 0) / perfume.comments.length).toFixed(1)
    : 0;

  const userHasCommented = perfume?.comments?.some(c => c.author?._id === user?._id);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-champagne min-h-screen pt-24">
        <div className="w-12 h-12 border-4 border-mocha/20 border-t-mocha rounded-full animate-spin" />
      </div>
    );
  }

  if (productDeleted) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        <BentoCard variant="outline" className="border-amber-200 bg-amber-50">
          <div className="text-center py-8">
            <svg className="w-16 h-16 mx-auto mb-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-xl font-semibold text-amber-700 mb-2">Product No Longer Available</h2>
            <p className="text-amber-600 mb-4">This product has been removed. Redirecting to product list...</p>
            <div className="w-8 h-8 border-4 border-amber-300 border-t-amber-600 rounded-full animate-spin mx-auto" />
          </div>
        </BentoCard>
      </div>
    );
  }

  if (error || !perfume) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
        <BentoCard variant="outline" className="border-red-200 bg-red-50">
          <div className="flex items-center gap-3 text-red-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error || 'Perfume not found'}
          </div>
        </BentoCard>
      </div>
    );
  }

  const tabs = [
    { id: 'details', label: 'Product Details' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'reviews', label: `Reviews (${perfume.comments?.length || 0})` },
  ];

  return (
    <div className="bg-champagne min-h-screen pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-cocoa-light">
          <Link to="/" className="hover:text-mocha transition-colors">Home</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link to="/perfumes" className="hover:text-mocha transition-colors">Products</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-cocoa font-medium">{perfume.perfumeName}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <BentoCard variant="default" padding="lg" hover={false} className="flex items-center justify-center min-h-[400px] animate-fade-in-up">
            {perfume.uri ? (
              <img
                src={perfume.uri}
                alt={perfume.perfumeName}
                className="max-w-full max-h-[500px] object-contain rounded-bento"
              />
            ) : (
              <div className="text-cocoa-light text-center py-20">
                <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>No Image Available</p>
              </div>
            )}
          </BentoCard>

          {/* Product Info */}
          <div className="space-y-5 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            {/* Concentration Badge */}
            <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold ${
              perfume.concentration?.toLowerCase() === 'extrait'
                ? 'bg-gradient-to-r from-gold to-gold-dark text-cocoa shadow-lg animate-bento-glow'
                : 'bg-mocha/10 text-mocha'
            }`}>
              {perfume.concentration || 'Fragrance'}
            </span>

            {/* Product Name */}
            <h1 className="font-heading text-3xl lg:text-4xl font-bold text-cocoa">
              {perfume.perfumeName}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= Math.round(averageRating) ? 'text-gold' : 'text-cocoa/20'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-cocoa-light text-sm">({perfume.comments?.length || 0} Reviews)</span>
            </div>

            {/* Description */}
            <p className="text-cocoa-light leading-relaxed">
              {perfume.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-bold text-cocoa">
                ${perfume.price}
              </span>
              <span className="text-cocoa-light">/ {perfume.volume}ml</span>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-cocoa/10">
              <div className="p-4 bg-champagne-dark rounded-xl">
                <span className="text-cocoa-light text-sm">Brand</span>
                <p className="font-semibold text-cocoa">{perfume.brand?.brandName || 'Unknown'}</p>
              </div>
              <div className="p-4 bg-champagne-dark rounded-xl">
                <span className="text-cocoa-light text-sm">For</span>
                <p className="font-semibold text-cocoa capitalize">{perfume.targetAudience}</p>
              </div>
              <div className="p-4 bg-champagne-dark rounded-xl">
                <span className="text-cocoa-light text-sm">Concentration</span>
                <p className="font-semibold text-cocoa">{perfume.concentration}</p>
              </div>
              <div className="p-4 bg-champagne-dark rounded-xl">
                <span className="text-cocoa-light text-sm">Volume</span>
                <p className="font-semibold text-cocoa">{perfume.volume}ml</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <BentoCard variant="default" padding="lg" hover={false} className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {/* Tab Headers */}
          <div className="flex gap-6 border-b border-cocoa/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-sm font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-cocoa'
                    : 'text-cocoa-light hover:text-cocoa'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-6">
            {activeTab === 'details' && (
              <div>
                <h3 className="font-heading text-xl font-bold text-cocoa mb-4">Product Details</h3>
                <p className="text-cocoa-light leading-relaxed">
                  {perfume.description}
                </p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <h3 className="font-heading text-xl font-bold text-cocoa mb-4">Ingredients</h3>
                <p className="text-cocoa-light leading-relaxed">
                  {perfume.ingredients || 'No ingredients information available.'}
                </p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="font-heading text-xl font-bold text-cocoa mb-6">
                  Customer Reviews
                </h3>

                {/* Action Error */}
                {actionError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 flex items-center justify-between">
                    <span>{actionError}</span>
                    <button onClick={() => setActionError('')} className="text-red-400 hover:text-red-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}

                {/* Message for Admin */}
                {isAuthenticated && user?.isAdmin && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Administrators cannot write product reviews.
                  </div>
                )}

                {/* Add Comment Form */}
                {isAuthenticated && !userHasCommented && !user?.isAdmin && (
                  <form onSubmit={handleAddComment} className="bg-champagne rounded-xl p-5 mb-6">
                    <h4 className="font-semibold mb-4" style={{ color: '#3D2C24' }}>Write a Review</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Your Rating</label>
                        <div className="flex gap-1">
                          {[1, 2, 3].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setComment({ ...comment, rating: n })}
                              className="p-1"
                            >
                              <svg
                                className={`w-8 h-8 ${n <= comment.rating ? 'text-gold' : 'text-cocoa/20'} hover:text-gold transition-colors`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#3D2C24' }}>Your Review</label>
                        <textarea
                          value={comment.content}
                          onChange={(e) => setComment({ ...comment, content: e.target.value })}
                          required
                          rows={3}
                          className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 resize-none transition-all"
                          style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#FFFFFF' }}
                          placeholder="Share your experience..."
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-2.5 text-white rounded-xl font-medium hover:shadow-lg transition-all btn-press ripple"
                        style={{ background: 'linear-gradient(135deg, #A47764, #5D3A4D)' }}
                      >
                        Submit Review
                      </button>
                    </div>
                  </form>
                )}

                {/* Message if user already commented */}
                {isAuthenticated && userHasCommented && (
                  <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    You have already reviewed this perfume. You can edit or delete your review below.
                  </div>
                )}

                {/* Login prompt */}
                {!isAuthenticated && (
                  <div className="bg-mocha/5 text-cocoa px-4 py-3 rounded-xl mb-6 text-sm">
                    Please <Link to="/login" className="text-gold font-medium hover:underline">login</Link> to write a review.
                  </div>
                )}

                {/* Reviews List */}
                <div className="space-y-4">
                  {perfume.comments?.length === 0 && (
                    <p className="text-cocoa-light text-center py-8">No reviews yet. Be the first to review!</p>
                  )}

                  {perfume.comments?.map((c) => (
                    <div key={c._id} className="bg-champagne rounded-xl p-5">
                      {editingComment && editingComment._id === c._id ? (
                        <form onSubmit={handleUpdateComment} className="space-y-4">
                          <div className="flex gap-1">
                            {[1, 2, 3].map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setEditingComment({ ...editingComment, rating: n })}
                                className="p-1"
                              >
                                <svg
                                  className={`w-6 h-6 ${n <= editingComment.rating ? 'text-gold' : 'text-cocoa/20'}`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              </button>
                            ))}
                          </div>
                          <textarea
                            value={editingComment.content}
                            onChange={(e) => setEditingComment({ ...editingComment, content: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 resize-none transition-all"
                            style={{ color: '#3D2C24', borderColor: 'rgba(61,44,36,0.2)', backgroundColor: '#FFFFFF' }}
                          />
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              className="px-4 py-2 text-white rounded-xl font-medium transition-colors"
                              style={{ backgroundColor: '#A47764' }}
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingComment(null)}
                              className="px-4 py-2 rounded-xl font-medium transition-colors"
                              style={{ backgroundColor: 'rgba(61,44,36,0.1)', color: '#3D2C24' }}
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4AF37, #A47764)' }}>
                                <span className="text-white font-semibold">
                                  {c.author?.name?.charAt(0)?.toUpperCase() || 'A'}
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold" style={{ color: '#3D2C24' }}>{c.author?.name || 'Anonymous'}</p>
                                <div className="flex gap-0.5">
                                  {[1, 2, 3].map((star) => (
                                    <svg
                                      key={star}
                                      className="w-4 h-4"
                                      fill="currentColor"
                                      viewBox="0 0 20 20"
                                      style={{ color: star <= c.rating ? '#D4AF37' : 'rgba(61,44,36,0.2)' }}
                                    >
                                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          <p style={{ color: '#7A6B63' }}>{c.content}</p>
                          {isAuthenticated && user?._id === c.author?._id && (
                            <div className="flex gap-2 mt-4">
                              <button
                                onClick={() => setEditingComment(c)}
                                className="px-3 py-1.5 text-sm rounded-lg transition-colors font-medium"
                                style={{ backgroundColor: 'rgba(212,175,55,0.1)', color: '#D4AF37' }}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => setShowDeleteModal(c._id)}
                                className="px-3 py-1.5 text-sm rounded-lg transition-colors font-medium"
                                style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </BentoCard>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <BentoCard variant="default" padding="lg" hover={false} className="max-w-sm mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-cocoa mb-2">Delete Review</h3>
              <p className="text-cocoa-light mb-6">Are you sure you want to delete this review?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-4 py-2.5 bg-cocoa/10 text-cocoa rounded-xl font-medium hover:bg-cocoa/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteComment(showDeleteModal)}
                  className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </BentoCard>
        </div>
      )}
    </div>
  );
};

export default PerfumeDetail;
