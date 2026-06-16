import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTrendingMovies, getTopRated, getNowPlaying, IMG_ORIG, IMG_BASE } from '../services/api';
import MovieCard from '../components/MovieCard';
import Spinner   from '../components/Spinner';

function HeroBanner({ movie }) {
  if (!movie) return null;
  const bg = movie.backdrop_path ? `${IMG_ORIG}${movie.backdrop_path}` : '';
  return (
    <div className="hero-banner" style={{ backgroundImage: `url(${bg})` }}>
      <div className="hero-banner__overlay" />
      <div className="hero-banner__content">
        <span className="badge">🔥 Tendance</span>
        <h1>{movie.title}</h1>
        <p>{movie.overview?.substring(0, 200)}...</p>
        <div className="hero-banner__actions">
          <Link to={`/movies/${movie.id}`} className="btn btn--primary">▶ Voir les détails</Link>
          <span className="hero-banner__rating">⭐ {movie.vote_average?.toFixed(1)} / 10</span>
        </div>
      </div>
    </div>
  );
}

function Section({ title, movies, loading }) {
  return (
    <section className="home-section">
      <h2 className="section-title">{title}</h2>
      {loading ? <Spinner /> : (
        <div className="movies-grid">
          {movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
        </div>
      )}
    </section>
  );
}

function Home() {
  const [trending,   setTrending]   = useState([]);
  const [topRated,   setTopRated]   = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [t, top, now] = await Promise.all([
          getTrendingMovies(),
          getTopRated(),
          getNowPlaying(),
        ]);
        setTrending(t.data.results);
        setTopRated(top.data.results);
        setNowPlaying(now.data.results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  return (
    <div className="home">
      <HeroBanner movie={trending[0]} />
      <div className="content">
        <Section title="🔥 Tendances de la semaine" movies={trending.slice(1, 7)} loading={loading} />
        <Section title="⭐ Les mieux notés"          movies={topRated.slice(0, 6)}  loading={loading} />
        <Section title="🎬 À l'affiche"              movies={nowPlaying.slice(0, 6)} loading={loading} />
      </div>
    </div>
  );
}

export default Home;
