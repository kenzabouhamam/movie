import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../store/authSlice';

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector(s => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => { if (user) navigate('/'); }, [user, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    dispatch(register(form));
  }

  return (
    <div className="auth-page">
      <div className="auth-card fade-up">
        <div className="auth-card__logo">🎬 Cine<span>Kenza</span></div>
        <h1 className="auth-card__title">Inscription</h1>
        <p className="auth-card__sub">Rejoins la communauté !</p>

        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom complet</label>
            <input className="form-input" type="text" value={form.name}
              onChange={e => setForm(p => ({...p, name: e.target.value}))}
              placeholder="Bouhamam Kenza" required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => setForm(p => ({...p, email: e.target.value}))}
              placeholder="ton@email.com" required />
          </div>
          <div className="form-group">
            <label className="form-label">Mot de passe (min. 6 caractères)</label>
            <input className="form-input" type="password" value={form.password}
              onChange={e => setForm(p => ({...p, password: e.target.value}))}
              placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? 'Création...' : 'Créer mon compte →'}
          </button>
        </form>

        <p className="auth-card__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
