import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getMovieDetails, getMovieReviews, createReview, deleteReview, toggleWishlist, IMG_BASE, IMG_ORIG } from '../services/api';
import { updateWishlist } from '../store/authSlice';
import MovieCard from '../components/MovieCard';
import Spinner   from '../components/Spinner';

function StarRating({ value, onChange }) {
  return (
    <div className="star-rating">
      {Array.from({ length: 10 }, (_, i) => (
        <button key={i+1} type="button" className={`star-btn ${value >= i+1 ? 'on' : ''}`} onClick={() => onChange(i+1)}>★</button>
      ))}
      <span>{value}/10</span>
    </div>
  );
}

function MovieDetail() {
  const { id }   = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);

  const [movie,   setMovie]   = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvg]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ rating: 7, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const inWishlist = user?.wishlist?.includes(parseInt(id));

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [mRes, rRes] = await Promise.all([
          getMovieDetails(id),
          getMovieReviews(id),
        ]);
        setMovie(mRes.data);
        setReviews(rRes.data.reviews);
        setAvg(rRes.data.average);
      } catch { setError('Film introuvable.'); }
      finally { setLoading(false); }
    }
    fetchData();
  }, [id]);

  async function handleWishlist() {
    if (!user) return;
    try {
      const res = await toggleWishlist(parseInt(id));
      dispatch(updateWishlist(res.data.wishlist));
    } catch {}
  }

  async function handleReview(e) {
    e.preventDefault();
    if (!form.comment.trim()) return;
    try {
      setSubmitting(true);
      await createReview({
        movieId: parseInt(id),
        movieTitle: movie.title,
        moviePoster: movie.poster_path,
        rating: form.rating,
        comment: form.comment,
      });
      const rRes = await getMovieReviews(id);
      setReviews(rRes.data.reviews);
      setAvg(rRes.data.average);
      setShowForm(false);
      setForm({ rating: 7, comment: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur');
    } finally { setSubmitting(false); }
  }

  async function handleDeleteReview(reviewId) {
    if (!window.confirm('Supprimer cette review ?')) return;
    try {
      await deleteReview(reviewId);
      setReviews(prev => prev.filter(r => r._id !== reviewId));
    } catch {}
  }

  if (loading) return <div className="content"><Spinner /></div>;
  if (!movie)  return <div className="content"><div className="alert error">Film introuvable.</div></div>;

  const trailer = movie.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');
  const director = movie.credits?.crew?.find(c => c.job === 'Director');
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <div className="movie-detail">
      {/* BACKDROP */}
      <div className="movie-detail__backdrop" style={{
        backgroundImage: movie.backdrop_path ? `url(${IMG_ORIG}${movie.backdrop_path})` : 'none'
      }}>
        <div className="movie-detail__backdrop-overlay" />
      </div>

      <div className="content movie-detail__content">
        <Link to="/movies" className="back-btn">← Retour</Link>

        <div className="movie-detail__hero">
          <img
            className="movie-detail__poster"
            src={movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : 'https://via.placeholder.com/300x450'}
            alt={movie.title}
          />
          <div className="movie-detail__info">
            <h1 className="movie-detail__title">{movie.title}</h1>
            {movie.tagline && <p className="movie-detail__tagline">"{movie.tagline}"</p>}

            <div className="movie-detail__meta">
              <span className="meta-badge">⭐ {movie.vote_average?.toFixed(1)}</span>
              <span className="meta-badge">📅 {movie.release_date?.split('-')[0]}</span>
              <span className="meta-badge">⏱ {movie.runtime} min</span>
              {avgRating && <span className="meta-badge meta-badge--teal">🎬 {avgRating}/10 (utilisateurs)</span>}
            </div>

            <div className="movie-detail__genres">
              {movie.genres?.map(g => <span key={g.id} className="genre-tag">{g.name}</span>)}
            </div>

            <p className="movie-detail__overview">{movie.overview}</p>

            {director && <p className="movie-detail__director">🎬 Réalisé par <strong>{director.name}</strong></p>}

            <div className="movie-detail__actions">
              {user && (
                <button className={`btn ${inWishlist ? 'btn--wish-active' : 'btn--outline'}`} onClick={handleWishlist}>
                  {inWishlist ? '❤️ Dans ma liste' : '🤍 Ajouter à ma liste'}
                </button>
              )}
              {!user && <Link to="/login" className="btn btn--primary">Connecte-toi pour noter</Link>}
              {user && !showForm && (
                <button className="btn btn--primary" onClick={() => setShowForm(true)}>✍️ Laisser une review</button>
              )}
            </div>
          </div>
        </div>

        {/* TRAILER */}
        {trailer && (
          <section className="movie-section">
            <h2 className="section-title">🎥 Bande-annonce</h2>
            <div className="trailer-wrap">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {/* CAST */}
        {cast.length > 0 && (
          <section className="movie-section">
            <h2 className="section-title">🎭 Casting</h2>
            <div className="cast-grid">
              {cast.map(actor => (
                <div key={actor.id} className="cast-card">
                  <img
                    src={actor.profile_path ? `${IMG_BASE}${actor.profile_path}` : 'https://via.placeholder.com/100x150?text=?'}
                    alt={actor.name}
                  />
                  <p className="cast-name">{actor.name}</p>
                  <p className="cast-role">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* REVIEW FORM */}
        {showForm && user && (
          <section className="movie-section">
            <h2 className="section-title">✍️ Ma review</h2>
            {error && <div className="alert error">{error}</div>}
            <form className="review-form" onSubmit={handleReview}>
              <label className="form-label">Note</label>
              <StarRating value={form.rating} onChange={v => setForm(p => ({ ...p, rating: v }))} />
              <label className="form-label">Commentaire</label>
              <textarea
                className="form-textarea"
                value={form.comment}
                onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
                placeholder="Ton avis sur ce film..."
                required
              />
              <div className="review-form__actions">
                <button type="button" className="btn btn--outline" onClick={() => setShowForm(false)}>Annuler</button>
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  {submitting ? 'Publication...' : 'Publier ma review'}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* REVIEWS */}
        <section className="movie-section">
          <h2 className="section-title">💬 Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p className="empty-text">Aucune review pour l'instant. Sois le premier !</p>
          ) : (
            <div className="reviews-list">
              {reviews.map(r => (
                <div key={r._id} className="review-card">
                  <div className="review-card__header">
                    <div className="review-avatar">{r.userName.charAt(0)}</div>
                    <div>
                      <p className="review-author">{r.userName}</p>
                      <p className="review-date">{new Date(r.createdAt).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <span className="review-rating">⭐ {r.rating}/10</span>
                    {user && user.id === r.user && (
                      <button className="review-delete" onClick={() => handleDeleteReview(r._id)}>🗑️</button>
                    )}
                  </div>
                  <p className="review-comment">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SIMILAR */}
        {movie.similar?.results?.length > 0 && (
          <section className="movie-section">
            <h2 className="section-title">🎬 Films similaires</h2>
            <div className="movies-grid">
              {movie.similar.results.slice(0, 6).map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default MovieDetail;
