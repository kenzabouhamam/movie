import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMe } from './store/authSlice';

import Navbar        from './components/Navbar';
import Home          from './pages/Home';
import Movies        from './pages/Movies';
import MovieDetail   from './pages/MovieDetail';
import Search        from './pages/Search';
import Wishlist      from './pages/Wishlist';
import Profile       from './pages/Profile';
import Login         from './pages/Login';
import Register      from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import NotFound      from './pages/NotFound';
import Spinner       from './components/Spinner';
import './App.css';

function ProtectedRoute({ children }) {
  const { user, checked } = useSelector(s => s.auth);
  if (!checked) return <Spinner />;
  if (!user)    return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user, checked } = useSelector(s => s.auth);
  if (!checked) return <Spinner />;
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('token')) dispatch(fetchMe());
    else dispatch({ type: 'auth/fetchMe/rejected' });
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/movies"      element={<Movies />} />
          <Route path="/movies/:id"  element={<MovieDetail />} />
          <Route path="/search"      element={<Search />} />
          <Route path="/login"       element={<Login />} />
          <Route path="/register"    element={<Register />} />
          <Route path="/wishlist"    element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
          <Route path="/profile"     element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin"       element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="*"            element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© 2025 <span>CineKenza</span> · Powered by TMDb & MERN Stack</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
