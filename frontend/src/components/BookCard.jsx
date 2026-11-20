import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const { success } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(book, 1);
    success(`Added "${book.title}" to cart!`);
  };

  const isOutOfStock = book.stock <= 0;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Featured / Genre Badge */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 2, display: 'flex', gap: '6px' }}>
        <span className="badge badge-primary">{book.genre}</span>
        {book.featured && (
          <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>
            Featured
          </span>
        )}
      </div>

      {/* Book Cover Image */}
      <Link to={`/books/${book._id}`} style={{ overflow: 'hidden', height: '240px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          src={book.image}
          alt={book.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
        />
      </Link>

      {/* Details Section */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
          <Star size={15} fill="#f59e0b" color="#f59e0b" />
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: '#b45309' }}>{book.rating || 4.5}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({book.numReviews || 0} reviews)</span>
        </div>

        <Link to={`/books/${book._id}`} style={{ textDecoration: 'none' }}>
          <h3
            style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--secondary)',
              lineHeight: 1.4,
              marginBottom: '4px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.8rem',
            }}
            title={book.title}
          >
            {book.title}
          </h3>
        </Link>

        <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          by <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{book.author}</span>
        </p>

        {/* Price & Add to Cart button */}
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)' }}>
          <div>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
              ${Number(book.price).toFixed(2)}
            </span>
            <div style={{ fontSize: '0.72rem', color: isOutOfStock ? 'var(--danger)' : 'var(--success)', fontWeight: 600 }}>
              {isOutOfStock ? 'Out of stock' : `${book.stock} in stock`}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="btn btn-primary btn-sm"
            style={{ opacity: isOutOfStock ? 0.5 : 1, cursor: isOutOfStock ? 'not-allowed' : 'pointer' }}
          >
            <ShoppingCart size={15} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
