const express = require('express');
const router  = express.Router();
const { getStats, getAllUsers, deleteUser, getAllReviews, deleteReview } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.use(protect, adminOnly);

router.get('/stats',           getStats);
router.get('/users',           getAllUsers);
router.delete('/users/:id',    deleteUser);
router.get('/reviews',         getAllReviews);
router.delete('/reviews/:id',  deleteReview);

module.exports = router;
