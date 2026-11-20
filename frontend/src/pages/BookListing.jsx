import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import api from '../services/api';
import BookCard from '../components/BookCard';

const BookListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter and pagination states initialized from URL parameters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get('genre') || 'All');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('inStock') === 'true');
  const [page, setPage] = useState(parseInt(searchParams.get('page'), 10) || 1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Sync state if URL query changes
  useEffect(() => {
    if (searchParams.get('search') !== null) setSearch(searchParams.get('search'));
    if (searchParams.get('genre') !== null) setSelectedGenre(searchParams.get('genre'));
  }, [searchParams]);

  // Load genres list
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await api.get('/books/genres');
        if (res.success && res.genres) {
          setGenres(res.genres);
        }
      } catch (err) {
        console.error('Failed to fetch genres:', err.message);
      }
    };
    fetchGenres();
  }, []);

  // Fetch books matching current filters
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (search.trim()) queryParams.set('search', search.trim());
        if (selectedGenre && selectedGenre !== 'All') queryParams.set('genre', selectedGenre);
        if (sortBy) queryParams.set('sort', sortBy);
        if (inStockOnly) queryParams.set('inStock', 'true');
        queryParams.set('page', page.toString());
        queryParams.set('limit', '8');

        // Update URL
        setSearchParams(queryParams);

        const res = await api.get(`/books?${queryParams.toString()}`);
        if (res.success) {
          setBooks(res.books || []);
          setTotalPages(res.totalPages || 1);
          setTotalCount(res.total || 0);
        }
      } catch (err) {
        console.error('Error loading books:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [search, selectedGenre, sortBy, inStockOnly, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedGenre('All');
    setSortBy('newest');
    setInStockOnly(false);
    setPage(1);
  };

  return (
    <div className="max-w-7xl" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Header Banner */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '0.5rem' }}>
          Bookstore Catalog
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Explore our collection of {totalCount} books across literature, science, engineering, and personal growth.
        </p>
      </div>

      {/* Filter and Control Bar */}
      <div
        className="card"
        style={{
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          alignItems: 'center',
        }}
      >
        {/* Search */}
        <form onSubmit={handleSearchSubmit} style={{ position: 'relative' }}>
          <input
            type="text"
            className="input"
            placeholder="Search title, author, ISBN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
          />
          <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
        </form>

        {/* Genre Selector */}
        <div>
          <select
            className="select"
            value={selectedGenre}
            onChange={(e) => {
              setSelectedGenre(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">All Genres</option>
            {genres.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name} ({g.count})
              </option>
            ))}
          </select>
        </div>

        {/* Sort Selector */}
        <div>
          <select
            className="select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Sort by: Newest Additions</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="title-asc">Title: A to Z</option>
          </select>
        </div>

        {/* In Stock & Reset */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => {
                setInStockOnly(e.target.checked);
                setPage(1);
              }}
              style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
            />
            In Stock Only
          </label>

          <button onClick={clearFilters} className="btn btn-secondary btn-sm" style={{ fontSize: '0.8rem' }}>
            Reset
          </button>
        </div>
      </div>

      {/* Books Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
            Loading books...
          </div>
        </div>
      ) : books.length === 0 ? (
        <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <BookOpen size={48} color="#94a3b8" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '0.5rem' }}>
            No books found matching your criteria
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Try adjusting your search keyword or relaxing the selected genre filter.
          </p>
          <button onClick={clearFilters} className="btn btn-primary">
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem', marginTop: '3.5rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={{ opacity: page <= 1 ? 0.5 : 1 }}
              >
                <ArrowLeft size={16} /> Previous
              </button>

              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', margin: '0 0.5rem' }}>
                Page {page} of {totalPages}
              </span>

              <button
                className="btn btn-secondary btn-sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                style={{ opacity: page >= totalPages ? 0.5 : 1 }}
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BookListing;
