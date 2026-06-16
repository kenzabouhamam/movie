const Review = require('../models/Review');

async function getMovieReviews(req, res) {
  try {
    const reviews = await Review.find({ movieId: req.params.movieId }).sort({ createdAt: -1 });
    const avg     = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
    res.json({ reviews, average: avg, count: reviews.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createReview(req, res) {
  try {
    const { movieId, movieTitle, moviePoster, rating, comment } = req.body;
    if (!movieId || !rating || !comment)
      return res.status(400).json({ error: 'Champs obligatoires manquants' });

    const existing = await Review.findOne({ movieId, user: req.user._id });
    if (existing)
      return res.status(400).json({ error: 'Tu as déjà laissé une review pour ce film' });

    const review = await Review.create({
      movieId, movieTitle, moviePoster,
      user: req.user._id, userName: req.user.name,
      rating, comment,
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateReview(req, res) {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
    if (!review) return res.status(404).json({ error: 'Review introuvable' });

    review.rating  = req.body.rating  || review.rating;
    review.comment = req.body.comment || review.comment;
    await review.save();
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteReview(req, res) {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
    if (!review) return res.status(404).json({ error: 'Review introuvable' });
    await review.deleteOne();
    res.json({ message: 'Review supprimée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getUserReviews(req, res) {
  try {
    const reviews = await Review.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getMovieReviews, createReview, updateReview, deleteReview, getUserReviews };
