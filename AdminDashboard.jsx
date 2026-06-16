import React, { useState, useEffect } from 'react';
import { getAdminStats, getAdminUsers, deleteAdminUser, getAdminReviews, deleteAdminReview } from '../services/api';
import Spinner from '../components/Spinner';

function AdminDashboard() {
  const [stats,   setStats]   = useState(null);
  const [users,   setUsers]   = useState([]);
  const [reviews, setReviews] = useState([]);
  const [tab,     setTab]     = useState('stats');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [s, u, r] = await Promise.all([getAdminStats(), getAdminUsers(), getAdminReviews()]);
        setStats(s.data);
        setUsers(u.data);
        setReviews(r.data);
      } catch {}
      finally { setLoading(false); }
    }
    fetchAll();
  }, []);

  async function handleDeleteUser(id) {
    if (!window.confirm('Supprimer cet utilisateur ?')) return;
    await deleteAdminUser(id);
    setUsers(prev => prev.filter(u => u._id !== id));
  }

  async function handleDeleteReview(id) {
    if (!window.confirm('Supprimer cette review ?')) return;
    await deleteAdminReview(id);
    setReviews(prev => prev.filter(r => r._id !== id));
  }

  if (loading) return <div className="content"><Spinner /></div>;

  return (
    <div className="content">
      <h1 className="page-title">⚙️ Dashboard Admin</h1>

      {/* Tabs */}
      <div className="admin-tabs">
        {['stats', 'users', 'reviews'].map(t => (
          <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'stats' ? '📊 Stats' : t === 'users' ? '👥 Utilisateurs' : '💬 Reviews'}
          </button>
        ))}
      </div>

      {/* Stats */}
      {tab === 'stats' && stats && (
        <div>
          <div className="admin-stats">
            <div className="stat-card"><span className="stat-num">{stats.users}</span><span className="stat-label">Utilisateurs</span></div>
            <div className="stat-card"><span className="stat-num">{stats.reviews}</span><span className="stat-label">Reviews</span></div>
          </div>
          <h2 className="section-title" style={{ marginTop: '2rem' }}>Derniers inscrits</h2>
          <div className="admin-table">
            {stats.recentUsers.map(u => (
              <div key={u._id} className="admin-row">
                <div className="review-avatar">{u.name.charAt(0)}</div>
                <div><p className="admin-name">{u.name}</p><p className="admin-email">{u.email}</p></div>
                <span className={`role-badge ${u.role === 'admin' ? 'admin' : ''}`}>{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users */}
      {tab === 'users' && (
        <div className="admin-table">
          {users.map(u => (
            <div key={u._id} className="admin-row">
              <div className="review-avatar">{u.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <p className="admin-name">{u.name}</p>
                <p className="admin-email">{u.email}</p>
              </div>
              <span className={`role-badge ${u.role === 'admin' ? 'admin' : ''}`}>{u.role}</span>
              <button className="btn btn--delete-sm" onClick={() => handleDeleteUser(u._id)}>🗑️</button>
            </div>
          ))}
        </div>
      )}

      {/* Reviews */}
      {tab === 'reviews' && (
        <div className="reviews-list">
          {reviews.map(r => (
            <div key={r._id} className="review-card">
              <div className="review-card__header">
                <div className="review-avatar">{r.userName.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <p className="review-author">{r.userName}</p>
                  <p className="review-movie-title">{r.movieTitle}</p>
                </div>
                <span className="review-rating">⭐ {r.rating}/10</span>
                <button className="btn btn--delete-sm" onClick={() => handleDeleteReview(r._id)}>🗑️</button>
              </div>
              <p className="review-comment">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
