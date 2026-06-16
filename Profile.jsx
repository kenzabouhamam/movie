import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getMyReviews, IMG_BASE } from '../services/api';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

function Profile() {
  const { user }   = useSelector(s => s.auth);
  const [reviews,  setReviews]  = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getMyReviews()
      .then(res => setReviews(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="content">
      <div className="profile-header">
        <div className="profile-avatar">{user?.name?.charAt(0)}</div>
        <div>
          <h1 className="profile-name">{user?.name}</h1>
          <p className="profile-email">{user?.email}</p>
          <span className={`role-badge ${user?.role === 'admin' ? 'admin' : ''}`}>{user?.role}</span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span className="stat-num">{reviews.length}</span>
          <span className="stat-label">Reviews</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{user?.wishlist?.length || 0}</span>
          <span className="stat-label">Films en liste</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">
            {reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '-'}
          </span>
          <span className="stat-label">Note moyenne</span>
        </div>
      </div>

      <h2 className="section-title" style={{ marginTop: '2rem' }}>Mes reviews</h2>
      {loading ? <Spinner /> : reviews.length === 0 ? (
        <p className="empty-text">Tu n'as pas encore laissé de review.</p>
      ) : (
        <div className="reviews-list">
          {reviews.map(r => (
            <div key={r._id} className="review-card">
              <div className="review-card__header">
                <Link to={`/movies/${r.movieId}`}>
                  {r.moviePoster && <img className="review-poster" src={`${IMG_BASE}${r.moviePoster}`} alt={r.movieTitle} />}
                </Link>
                <div style={{ flex: 1 }}>
                  <Link to={`/movies/${r.movieId}`} className="review-movie-title">{r.movieTitle}</Link>
                  <p className="review-date">{new Date(r.createdAt).toLocaleDateString('fr-FR')}</p>
                </div>
                <span className="review-rating">⭐ {r.rating}/10</span>
              </div>
              <p className="review-comment">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Profile;
