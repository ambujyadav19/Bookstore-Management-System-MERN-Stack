const Book = require('../models/Book');

// @desc    Get all books with search, filters & pagination
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 12);
    const skip = (page - 1) * limit;

    const query = {};

    // Search keyword across title, author, description, or ISBN
    if (req.query.search && req.query.search.trim()) {
      const searchRegex = new RegExp(req.query.search.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { author: searchRegex },
        { genre: searchRegex },
        { ISBN: searchRegex },
        { description: searchRegex },
      ];
    }

    // Genre filter
    if (req.query.genre && req.query.genre !== 'All') {
      query.genre = req.query.genre;
    }

    // Author filter
    if (req.query.author) {
      query.author = new RegExp(req.query.author.trim(), 'i');
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    // Stock availability filter
    if (req.query.inStock === 'true') {
      query.stock = { $gt: 0 };
    }

    // Sorting
    let sort = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price-asc':
          sort = { price: 1 };
          break;
        case 'price-desc':
          sort = { price: -1 };
          break;
        case 'rating':
          sort = { rating: -1 };
          break;
        case 'title-asc':
          sort = { title: 1 };
          break;
        case 'newest':
        default:
          sort = { createdAt: -1 };
          break;
      }
    }

    const total = await Book.countDocuments(query);
    const books = await Book.find(query).sort(sort).skip(skip).limit(limit);

    res.json({
      success: true,
      count: books.length,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1,
      books,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get featured books
// @route   GET /api/books/featured
// @access  Public
const getFeaturedBooks = async (req, res, next) => {
  try {
    const featuredBooks = await Book.find({ featured: true }).limit(8);
    // If fewer than 4 featured books, fallback to top-rated
    if (featuredBooks.length < 4) {
      const topBooks = await Book.find().sort({ rating: -1, stock: -1 }).limit(8);
      return res.json({ success: true, count: topBooks.length, books: topBooks });
    }
    res.json({ success: true, count: featuredBooks.length, books: featuredBooks });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all unique genres with count
// @route   GET /api/books/genres
// @access  Public
const getGenres = async (req, res, next) => {
  try {
    const genres = await Book.aggregate([
      { $group: { _id: '$genre', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json({
      success: true,
      genres: genres.map((g) => ({ name: g._id, count: g.count })),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with specified ID',
      });
    }
    res.json({ success: true, book });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new book (Admin only)
// @route   POST /api/books
// @access  Private/Admin
const createBook = async (req, res, next) => {
  try {
    const { title, author, price, genre, stock, ISBN, description, image, rating, featured } =
      req.body;

    if (!title || !author || price === undefined || !genre || stock === undefined || !ISBN || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, author, price, genre, stock, ISBN, description',
      });
    }

    const existingISBN = await Book.findOne({ ISBN: ISBN.trim() });
    if (existingISBN) {
      return res.status(400).json({
        success: false,
        message: `A book with ISBN ${ISBN} already exists`,
      });
    }

    const book = await Book.create({
      title: title.trim(),
      author: author.trim(),
      price: Number(price),
      genre: genre.trim(),
      stock: Number(stock),
      ISBN: ISBN.trim(),
      description: description.trim(),
      image: image && image.trim() ? image.trim() : undefined,
      rating: rating !== undefined ? Number(rating) : 4.5,
      featured: Boolean(featured),
    });

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a book (Admin only)
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = async (req, res, next) => {
  try {
    let book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with specified ID',
      });
    }

    // Check if new ISBN clashes with another book
    if (req.body.ISBN && req.body.ISBN !== book.ISBN) {
      const existingISBN = await Book.findOne({
        ISBN: req.body.ISBN.trim(),
        _id: { $ne: req.params.id },
      });
      if (existingISBN) {
        return res.status(400).json({
          success: false,
          message: `Another book already uses ISBN ${req.body.ISBN}`,
        });
      }
    }

    book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Book updated successfully',
      book,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a book (Admin only)
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with specified ID',
      });
    }

    await Book.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: `Book '${book.title}' was deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBooks,
  getFeaturedBooks,
  getGenres,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
