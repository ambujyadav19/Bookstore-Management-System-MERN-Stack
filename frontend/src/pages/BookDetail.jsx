import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw, Check, BookOpen, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const BookDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { success, error } = useToast();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/books/${id}`);
        if (res.success && res.book) {
          setBook(res.book);
        }
      } catch (err) {
        error('Book not found or error loading book details');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleAddToCart = () => {
    if (!book) return;
    if (quantity > book.stock) {
      error(`Cannot add more than available stock (${book.stock})`);
      return;
    }
    addToCart(book, quantity);
    success(`Added ${quantity} × "${book.title}" to cart!`);
  };

  if (loading) {
    return (
      <div className="max-w-7xl" style={{ padding: '5rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading book details...
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-7xl" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <AlertCircle size={48} color="#ef4444" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Book Not Found</h2>
        <Link to="/books" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>
    );
  }

  const isOutOfStock = book.stock <= 0;

  return (
    <div className="max-w-7xl" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/books" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', alignItems: 'start' }}>
        {/* Book Cover Image */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="card" style={{ maxWidth: '420px', width: '100%', overflow: 'hidden', padding: '1rem', background: 'white' }}>
            <img
              src={book.image}
              alt={book.title}
              style={{ width: '100%', height: '480px', objectFit: 'cover', borderRadius: '12px' }}
            />
          </div>
        </div>

        {/* Book Information */}
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-primary">{book.genre}</span>
            {book.featured && (
              <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>
                Featured Bestseller
              </span>
            )}
          </div>

          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--secondary)', lineHeight: 1.25, marginBottom: '0.5rem' }}>
            {book.title}
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Written by <strong style={{ color: 'var(--secondary)' }}>{book.author}</strong>
          </p>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < Math.floor(book.rating || 4.5) ? '#f59e0b' : '#e2e8f0'}
                  color="#f59e0b"
                />
              ))}
            </div>
            <span style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '0.925rem' }}>
              {book.rating || 4.5}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              • {book.numReviews || 0} customer ratings
            </span>
          </div>

          {/* Price & Stock Card */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', background: '#f8fafc' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)' }}>
                ${Number(book.price).toFixed(2)}
              </span>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isOutOfStock ? 'var(--danger)' : 'var(--success)' }}>
                {isOutOfStock ? 'Currently Out of Stock' : `In Stock (${book.stock} copies left)`}
              </span>
            </div>

            {/* Quantity Selector & Add Button */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', background: 'white' }}>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={isOutOfStock || quantity <= 1}
                  style={{ padding: '0.6rem 1rem', background: 'none', border: 'none', fontSize: '1.1rem', fontWeight: 700 }}
                >
                  -
                </button>
                <span style={{ width: '40px', textAlign: 'center', fontWeight: 700 }}>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(book.stock, q + 1))}
                  disabled={isOutOfStock || quantity >= book.stock}
                  style={{ padding: '0.6rem 1rem', background: 'none', border: 'none', fontSize: '1.1rem', fontWeight: 700 }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="btn btn-primary"
                style={{ flex: 1, padding: '0.8rem 1.5rem', fontSize: '1rem', opacity: isOutOfStock ? 0.5 : 1 }}
              >
                <ShoppingCart size={18} /> {isOutOfStock ? 'Sold Out' : 'Add to Shopping Cart'}
              </button>
            </div>
          </div>

          {/* Book Synopsis */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--secondary)' }}>
              Synopsis & Overview
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              {book.description}
            </p>
          </div>

          {/* Book Specifications */}
          <div className="table-container" style={{ marginBottom: '2rem' }}>
            <table>
              <tbody>
                <tr>
                  <th style={{ width: '35%' }}>Standard ISBN</th>
                  <td>{book.ISBN}</td>
                </tr>
                <tr>
                  <th>Genre & Category</th>
                  <td>{book.genre}</td>
                </tr>
                <tr>
                  <th>Author</th>
                  <td>{book.author}</td>
                </tr>
                <tr>
                  <th>Stock Inventory</th>
                  <td>{book.stock} units</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Guarantee Badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
              <Truck size={18} color="var(--primary)" /> Fast track shipping
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
              <ShieldCheck size={18} color="var(--success)" /> Genuine edition verified
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
