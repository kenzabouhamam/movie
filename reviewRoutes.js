const express = require('express');
const router  = express.Router();
const { getMovieReviews, createReview, updateReview, deleteReview, getUserReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/movie/:movieId',   getMovieReviews);
router.get('/my',    protect,   getUserReviews);
router.post('/',     protect,   createReview);
router.put('/:id',   protect,   updateReview);
router.delete('/:id', protect,  deleteReview);

module.exports = router;
