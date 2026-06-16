const User   = require('../models/User');
const Review = require('../models/Review');

async function getStats(req, res) {
  try {
    const [users, reviews] = await Promise.all([
      User.countDocuments(),
      Review.countDocuments(),
    ]);
    const recentReviews = await Review.find().sort({ createdAt: -1 }).limit(5);
    const recentUsers   = await User.find().sort({ createdAt: -1 }).limit(5).select('-password');
    res.json({ users, reviews, recentReviews, recentUsers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteUser(req, res) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    await Review.deleteMany({ user: req.params.id });
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getAllReviews(req, res) {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteReview(req, res) {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: 'Review supprimée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getStats, getAllUsers, deleteUser, getAllReviews, deleteReview };
