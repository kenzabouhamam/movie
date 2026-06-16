import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import Spinner   from '../components/Spinner';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [movies,  setMovies]  = useState([]);
  const [loading, setLoading] = useState(false);
  const [page,    setPage]    = useState(1);
  const [total,   setTotal]   = useState(0);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    searchMovies(query, page)
      .then(res => { setMovies(res.data.results); setTotal(res.data.total_pages); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [query, page]);

  return (
    <div className="content">
      <h1 className="page-title">🔍 Résultats pour "<span>{query}</span>"</h1>
      {loading ? <Spinner /> : (
        <>
          {movies.length === 0 ? (
            <div className="empty-text">Aucun film trouvé pour cette recherche.</div>
          ) : (
            <>
              <p className="results-count">{movies.length} films trouvés</p>
              <div className="movies-grid">
                {movies.map((m, i) => <MovieCard key={m.id} movie={m} index={i} />)}
              </div>
              <div className="pagination">
                <button className="btn btn--outline" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}>← Précédent</button>
                <span>Page {page} / {Math.min(total, 500)}</span>
                <button className="btn btn--outline" onClick={() => setPage(p => p+1)} disabled={page>=total}>Suivant →</button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Search;
