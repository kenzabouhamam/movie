import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { IMG_BASE } from '../services/api';
import { toggleWishlist } from '../services/api';
import { updateWishlist } from '../store/authSlice';

function MovieCard({ movie, index = 0 }) {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const inWishlist = user?.wishlist?.includes(movie.id);

  async function handleWishlist(e) {
    e.preventDefault();
    if (!user) return;
    try {
      const res = await toggleWishlist(movie.id);
      dispatch(updateWishlist(res.data.wishlist));
    } catch {}
  }

  const poster = movie.poster_path
    ? `${IMG_BASE}${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <Link to={`/movies/${movie.id}`} className="movie-card fade-up" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="movie-card__img-wrap">
        <img src={poster} alt={movie.title} loading="lazy" />
        <div className="movie-card__overlay">
          <span className="movie-card__rating">⭐ {movie.vote_average?.toFixed(1)}</span>
          {user && (
            <button
              className={`movie-card__wish ${inWishlist ? 'active' : ''}`}
              onClick={handleWishlist}
              title={inWishlist ? 'Retirer de ma liste' : 'Ajouter à ma liste'}
            >
              {inWishlist ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <p className="movie-card__year">{movie.release_date?.split('-')[0]}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
