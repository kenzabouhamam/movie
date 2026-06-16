import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getMovieDetails, IMG_BASE } from '../services/api';
import MovieCard from '../components/MovieCard';
import Spinner   from '../components/Spinner';

function Wishlist() {
  const { user }  = useSelector(s => s.auth);
  const [movies,  setMovies]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWishlist() {
      if (!user?.wishlist?.length) { setLoading(false); return; }
      try {
        const results = await Promise.all(user.wishlist.map(id => getMovieDetails(id)));
        setMovies(results.map(r => r.data));
      } catch {}
      finally { setLoading(false); }
    }
    fetchWishlist();
  }, [user?.wishlist]);

  return (
    <div className="content">
      <h1 className="page-title">❤️ Ma liste de films</h1>
      {loading ? <Spinner /> : movies.length === 0 ? (
        <div className="empty-state">
          <p>Ta liste est vide.</p>
          <p>Explore les films et clique sur 🤍 pour les ajouter !</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
