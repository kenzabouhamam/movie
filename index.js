require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');

const authRoutes   = require('./routes/authRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminRoutes  = require('./routes/adminRoutes');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── CORS ──
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// ── Middlewares ──
app.use(express.json());

// ── MongoDB ──
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connecté à MongoDB Atlas'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));

// ── Routes ──
app.use('/api/auth',    authRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin',   adminRoutes);

// ── Test ──
app.get('/', (req, res) => {
  res.json({ message: '🎬 Movie API is running!', version: '1.0.0' });
});

// ── 404 ──
app.use((req, res) => res.status(404).json({ error: 'Route introuvable' }));

app.listen(PORT, () => console.log(`🚀 API démarrée sur http://localhost:${PORT}`));
