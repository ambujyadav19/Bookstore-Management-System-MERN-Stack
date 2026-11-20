import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', marginTop: '4rem', paddingTop: '3.5rem', paddingBottom: '2rem' }}>
      <div className="max-w-7xl">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Col 1: About */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{ background: 'var(--primary-gradient)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                <BookOpen size={20} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>
                Page<span style={{ color: '#818cf8' }}>Turner</span>
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: '#94a3b8' }}>
              Your premier full-stack destination for books across science, technology, fiction, and literature. Built with modern MERN architecture, responsive UI, secure JWT authentication, and MongoDB Atlas.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.975rem', fontWeight: 700, marginBottom: '1.25rem', letterSpacing: '0.5px' }}>
              Explore
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <li><Link to="/" style={{ color: '#cbd5e1', transition: 'color 0.2s' }}>Home</Link></li>
              <li><Link to="/books" style={{ color: '#cbd5e1' }}>All Books Catalog</Link></li>
              <li><Link to="/cart" style={{ color: '#cbd5e1' }}>Shopping Cart</Link></li>
              <li><Link to="/orders" style={{ color: '#cbd5e1' }}>Order Tracking</Link></li>
              <li><a href="http://localhost:5000/api/docs" target="_blank" rel="noreferrer" style={{ color: '#818cf8', fontWeight: 600 }}>Swagger API Docs ↗</a></li>
            </ul>
          </div>

          {/* Col 3: Popular Genres */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.975rem', fontWeight: 700, marginBottom: '1.25rem', letterSpacing: '0.5px' }}>
              Categories
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <li><Link to="/books?genre=Technology" style={{ color: '#cbd5e1' }}>Technology & Code</Link></li>
              <li><Link to="/books?genre=Fiction" style={{ color: '#cbd5e1' }}>Fiction & Classics</Link></li>
              <li><Link to="/books?genre=Sci-Fi" style={{ color: '#cbd5e1' }}>Science Fiction</Link></li>
              <li><Link to="/books?genre=Self-Help" style={{ color: '#cbd5e1' }}>Self-Help & Habits</Link></li>
              <li><Link to="/books?genre=Finance" style={{ color: '#cbd5e1' }}>Business & Finance</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Project */}
          <div>
            <h4 style={{ color: 'white', fontSize: '0.975rem', fontWeight: 700, marginBottom: '1.25rem', letterSpacing: '0.5px' }}>
              Project Info
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="#818cf8" /> HCL Skybrisk Internship Project
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="#818cf8" /> yadavambuj503@gmail.com
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="#818cf8" /> MongoDB Atlas Connected
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.825rem' }}>
          <div>
            © 2026 PageTurner Bookstore Management System. Built with MERN Stack (React + Node.js + Express + MongoDB).
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            Designed & Developed by <strong style={{ color: 'white' }}>Ambuj Yadav</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
