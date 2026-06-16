import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user }  = useSelector(s => s.auth);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  function handleLogout() { dispatch(logout()); navigate('/'); }

  function handleSearch(e) {
    e.preventDefault();
    if (search.trim()) { navigate(`/search?q=${encodeURIComponent(search.trim())}`); setSearch(''); }
  }

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">🎬 Cine<span>Kenza</span></Link>

        <form className="navbar__search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Rechercher un film..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>

        <div className={`navbar__links ${open ? 'open' : ''}`}>
          <NavLink to="/"       end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Accueil</NavLink>
          <NavLink to="/movies"     className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Films</NavLink>
          {user && (
            <NavLink to="/wishlist" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>❤️ Ma liste</NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin"    className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>⚙️ Admin</NavLink>
          )}
          {user ? (
            <div className="navbar__user">
              <NavLink to="/profile" className="navbar__avatar-btn">
                <div className="navbar__avatar">{user.name.charAt(0).toUpperCase()}</div>
                <span>{user.name.split(' ')[0]}</span>
              </NavLink>
              <button className="navbar__logout" onClick={handleLogout}>Déconnexion</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn--primary btn--sm">Connexion</Link>
          )}
        </div>

        <button className="navbar__burger" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
