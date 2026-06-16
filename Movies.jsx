import React, { useState, useEffect, useCallback } from 'react';
import { discoverMovies, getGenres } from '../services/api';
import MovieCard from '../components/MovieCard';
import Spinner   from '../components/Spinner';

const SORT_OPTIONS = [
  { value: 'popularity.desc',     label: 'Popularité ↓' },
  { value: 'vote_average.desc',   label: 'Note ↓' },
  { value: 'release_date.desc',   label: 'Date ↓' },
  { value: 'release_date.asc',    label: 'Date ↑' },
];

const YEARS = ['Toutes', ...Array.from({ length: 30 }, (_, i) => String(2024 - i))];

function Movies() {
  const [movies,  setMovies]  = useState([]);
  const [genres,  setGenres]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,    setPage]    = useState(1);
  const [total,   setTotal]   = useState(0);

  const [filters, setFilters] = useState({
    genre: '', year: '', sort: 'popularity.desc',
  });

  // Charger les genres
  useEffect(() => {
    getGenres().then(res => setGenres(res.data.genres)).catch(() => {});
  }, []);

  // Charger les films
  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        sort_by: filters.sort,
        ...(filters.genre && { with_genres: filters.genre }),
        ...(filters.year && filters.year !== 'Toutes' && { primary_release_year: filters.year }),
      };
      const res = await discoverMovies(params);
      setMovies(res.data.results);
      setTotal(res.data.total_pages);
    } catch {}
    finally { setLoading(false); }
  }, [page, filters]);

  useEffect(() => { fetchMovies(); }, [fetchMovies]);

  function handleFilter(key, val) {
    setFilters(p => ({ ...p, [key]: val }));
    setPage(1);
  }

  return (
    <div className="content">
      <h1 className="page-title">🎬 Catalogue de films</h1>

      {/* Filtres */}
      <div className="filters-bar">
        <select className="filter-select" value={filters.genre} onChange={e => handleFilter('genre', e.target.value)}>
          <option value="">Tous les genres</option>
          {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>

        <select className="filter-select" value={filters.year} onChange={e => handleFilter('year', e.target.value)}>
          {YEARS.map(y => <option key={y} value={y === 'Toutes' ? '' : y}>{y}</option>)}
        </select>

        <select className="filter-select" value={filters.sort} onChange={e => handleFilter('sort', e.target.value)}>
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {loading ? <Spinner /> : (
        <>
          <div className="movies-grid">
            {movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
          </div>
          {/* Pagination */}
          <div className="pagination">
            <button className="btn btn--outline" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Précédent</button>
            <span>Page {page} / {Math.min(total, 500)}</span>
            <button className="btn btn--outline" onClick={() => setPage(p => p + 1)} disabled={page >= total}>Suivant →</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Movies;
