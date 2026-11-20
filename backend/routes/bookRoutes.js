const express = require('express');
const router = express.Router();
const {
  getBooks,
  getFeaturedBooks,
  getGenres,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');
const { protect, admin } = require('../middleware/auth');

// Public routes
router.get('/', getBooks);
router.get('/featured', getFeaturedBooks);
router.get('/genres', getGenres);
router.get('/:id', getBookById);

// Admin-only routes
router.post('/', protect, admin, createBook);
router.put('/:id', protect, admin, updateBook);
router.delete('/:id', protect, admin, deleteBook);

module.exports = router;
