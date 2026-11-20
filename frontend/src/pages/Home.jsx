import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Truck, ShieldCheck, RefreshCw, ArrowRight, TrendingUp } from 'lucide-react';
import api from '../services/api';
import BookCard from '../components/BookCard';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/books/featured');
        if (res.success && res.books) {
          setFeaturedBooks(res.books);
        }
      } catch (err) {
        console.error('Failed to load featured books:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Technology', desc: 'Software, AI, Architecture', count: '10+ Titles', icon: '💻', color: '#e0e7ff' },
    { name: 'Fiction', desc: 'Literary classics & stories', count: '15+ Titles', icon: '📖', color: '#fef3c7' },
    { name: 'Sci-Fi', desc: 'Space, Dystopia & Futures', count: '8+ Titles', icon: '🚀', color: '#f3e8ff' },
    { name: 'Self-Help', desc: 'Habits, Mindset & Focus', count: '12+ Titles', icon: '🌱', color: '#dcfce7' },
    { name: 'Finance', desc: 'Investing, Startups, Wealth', count: '6+ Titles', icon: '📈', color: '#ffedd5' },
    { name: 'Biography', desc: 'Icons, Innovators, History', count: '5+ Titles', icon: '🏛️', color: '#e0f2fe' },
  ];

  return (
    <div style={{ paddingBottom: '3rem' }}>
      {/* Hero Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)',
          color: 'white',
          padding: '4.5rem 1.5rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="max-w-7xl" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.1)', padding: '0.4rem 0.85rem', borderRadius: '9999px', fontSize: '0.825rem', fontWeight: 600, color: '#c7d2fe', marginBottom: '1.25rem' }}>
              <Sparkles size={16} color="#fbbf24" /> Discover Your Next Bestseller
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-0.5px' }}>
              Stories & Wisdom That Shape the Future.
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '540px' }}>
              Explore curated literature, engineering blueprints, business strategies, and timeless tales. Seamless ordering with real-time inventory management.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/books" className="btn btn-primary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
                Browse Catalog <ArrowRight size={18} />
              </Link>
              <Link to="/books?genre=Technology" className="btn btn-secondary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem', background: 'rgba(255, 255, 255, 0.12)', color: 'white', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                Tech & Coding
              </Link>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', maxWidth: '420px', width: '100%' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, rgba(0,0,0,0) 70%)', transform: 'scale(1.2)', zIndex: 0 }}></div>
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800"
                alt="Featured Book"
                style={{ width: '100%', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', position: 'relative', zIndex: 1, border: '4px solid rgba(255, 255, 255, 0.1)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Banner */}
      <section style={{ backgroundColor: 'white', borderBottom: '1px solid var(--border-light)', padding: '2rem 1.5rem' }}>
        <div className="max-w-7xl" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#eef2ff', padding: '0.75rem', borderRadius: '12px', color: 'var(--primary)' }}>
              <Truck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>Express Delivery</h4>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Free shipping on orders over $50</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#ecfdf5', padding: '0.75rem', borderRadius: '12px', color: 'var(--success)' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>Secure Checkout</h4>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>JWT auth & encrypted processing</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#fef3c7', padding: '0.75rem', borderRadius: '12px', color: 'var(--accent)' }}>
              <RefreshCw size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>Instant Updates</h4>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Live stock tracking & alerts</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: '#f3e8ff', padding: '0.75rem', borderRadius: '12px', color: '#9333ea' }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>Top Rated Titles</h4>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Verified ratings & expert reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="max-w-7xl" style={{ marginTop: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
          <div>
            <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Handpicked Catalog
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '0.25rem' }}>
              Featured & Trending Books
            </h2>
          </div>
          <Link to="/books" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.925rem' }}>
            View All ({featuredBooks.length}+) <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Loading featured books...
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {featuredBooks.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </section>

      {/* Category Grid Section */}
      <section className="max-w-7xl" style={{ marginTop: '4.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Curated Genres
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '0.25rem' }}>
            Explore by Subject
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem' }}>
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/books?genre=${encodeURIComponent(cat.name)}`}
              className="card"
              style={{ padding: '1.5rem', textAlign: 'center', textDecoration: 'none', transition: 'all 0.2s ease' }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{cat.icon}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                {cat.name}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                {cat.desc}
              </p>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>
                {cat.count}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
