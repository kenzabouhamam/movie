const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  movieId:   { type: Number, required: true },
  movieTitle:{ type: String, required: true },
  moviePoster:{ type: String, default: '' },
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName:  { type: String, required: true },
  rating:    { type: Number, required: true, min: 1, max: 10 },
  comment:   { type: String, required: true, trim: true },
}, { timestamps: true });

// Un utilisateur = une review par film
reviewSchema.index({ movieId: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
