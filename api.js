import axios from 'axios';

const TMDB_KEY  = '35140a6847f93b9e4d5ee29bdbecf22a';
const TMDB_BASE = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p/w500';
export const IMG_ORIG = 'https://image.tmdb.org/t/p/original';

// ── TMDb API ──
const tmdb = axios.create({ baseURL: TMDB_BASE });

export const tmdbGet = (path, params = {}) =>
  tmdb.get(path, { params: { api_key: TMDB_KEY, language: 'fr-FR', ...params } });

export const getPopularMovies  = (page = 1)     => tmdbGet('/movie/popular',    { page });
export const getTrendingMovies = ()              => tmdbGet('/trending/movie/week');
export const getTopRated       = (page = 1)     => tmdbGet('/movie/top_rated',  { page });
export const getNowPlaying     = (page = 1)     => tmdbGet('/movie/now_playing',{ page });
export const getUpcoming       = (page = 1)     => tmdbGet('/movie/upcoming',   { page });
export const getMovieDetails   = (id)           => tmdbGet(`/movie/${id}`, { append_to_response: 'credits,videos,similar' });
export const searchMovies      = (query, page = 1) => tmdbGet('/search/movie',  { query, page });
export const getGenres         = ()             => tmdbGet('/genre/movie/list');
export const getMoviesByGenre  = (genreId, page = 1) => tmdbGet('/discover/movie', { with_genres: genreId, page, sort_by: 'popularity.desc' });
export const discoverMovies    = (params)       => tmdbGet('/discover/movie', params);

// ── Backend API ──
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const registerUser     = (data)    => API.post('/auth/register', data);
export const loginUser        = (data)    => API.post('/auth/login', data);
export const getMe            = ()        => API.get('/auth/me');
export const toggleWishlist   = (movieId) => API.post(`/auth/wishlist/${movieId}`);

// Reviews
export const getMovieReviews  = (movieId) => API.get(`/reviews/movie/${movieId}`);
export const createReview     = (data)    => API.post('/reviews', data);
export const updateReview     = (id, data)=> API.put(`/reviews/${id}`, data);
export const deleteReview     = (id)      => API.delete(`/reviews/${id}`);
export const getMyReviews     = ()        => API.get('/reviews/my');

// Admin
export const getAdminStats    = ()        => API.get('/admin/stats');
export const getAdminUsers    = ()        => API.get('/admin/users');
export const deleteAdminUser  = (id)      => API.delete(`/admin/users/${id}`);
export const getAdminReviews  = ()        => API.get('/admin/reviews');
export const deleteAdminReview= (id)      => API.delete(`/admin/reviews/${id}`);
