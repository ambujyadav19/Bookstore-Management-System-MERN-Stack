import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  DollarSign,
  ShoppingBag,
  Users,
  AlertTriangle,
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  Layers,
  X,
  ExternalLink,
} from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmModal from '../components/ConfirmModal';

const AdminDashboard = () => {
  const { success, error } = useToast();

  const [activeTab, setActiveTab] = useState('books'); // 'books' | 'orders'
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Books State
  const [books, setBooks] = useState([]);
  const [booksLoading, setBooksLoading] = useState(true);
  const [bookSearch, setBookSearch] = useState('');
  const [bookPage, setBookPage] = useState(1);
  const [bookTotalPages, setBookTotalPages] = useState(1);

  // Book Modal (Add / Edit)
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [bookFormData, setBookFormData] = useState({
    title: '',
    author: '',
    price: '',
    genre: 'Technology',
    stock: '',
    ISBN: '',
    description: '',
    image: '',
    featured: false,
  });

  // Delete Book Confirm Modal
  const [bookToDelete, setBookToDelete] = useState(null);

  // Orders State
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [orderPage, setOrderPage] = useState(1);
  const [orderTotalPages, setOrderTotalPages] = useState(1);

  // Fetch KPI Stats
  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      if (res.success && res.stats) {
        setStats(res.stats);
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err.message);
    } finally {
      setLoadingStats(false);
    }
  };

  // Fetch Books
  const fetchBooks = async () => {
    setBooksLoading(true);
    try {
      const query = new URLSearchParams({
        page: bookPage,
        limit: 10,
      });
      if (bookSearch.trim()) query.set('search', bookSearch.trim());

      const res = await api.get(`/books?${query.toString()}`);
      if (res.success) {
        setBooks(res.books || []);
        setBookTotalPages(res.totalPages || 1);
      }
    } catch (err) {
      error('Failed to load books catalog');
    } finally {
      setBooksLoading(false);
    }
  };

  // Fetch Orders
  const fetchOrders = async () => {
    setOrdersLoading(true);
    try {
      const query = new URLSearchParams({
        page: orderPage,
        limit: 10,
      });
      if (orderStatusFilter !== 'All') query.set('status', orderStatusFilter);

      const res = await api.get(`/orders?${query.toString()}`);
      if (res.success) {
        setOrders(res.orders || []);
        setOrderTotalPages(res.totalPages || 1);
      }
    } catch (err) {
      error('Failed to load orders');
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'books') {
      fetchBooks();
    } else {
      fetchOrders();
    }
  }, [activeTab, bookPage, bookSearch, orderPage, orderStatusFilter]);

  // Handle Book Form Submit (Create or Update)
  const handleBookSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        // Update
        const res = await api.put(`/books/${editingBook._id}`, bookFormData);
        if (res.success) {
          success(`Book "${res.book.title}" updated successfully!`);
          setIsBookModalOpen(false);
          setEditingBook(null);
          fetchBooks();
          fetchStats();
        }
      } else {
        // Create
        const res = await api.post('/books', bookFormData);
        if (res.success) {
          success(`Book "${res.book.title}" created successfully!`);
          setIsBookModalOpen(false);
          fetchBooks();
          fetchStats();
        }
      }
    } catch (err) {
      error(err.message || 'Operation failed');
    }
  };

  // Open Edit Modal
  const handleOpenEdit = (book) => {
    setEditingBook(book);
    setBookFormData({
      title: book.title,
      author: book.author,
      price: book.price,
      genre: book.genre,
      stock: book.stock,
      ISBN: book.ISBN,
      description: book.description,
      image: book.image || '',
      featured: Boolean(book.featured),
    });
    setIsBookModalOpen(true);
  };

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingBook(null);
    setBookFormData({
      title: '',
      author: '',
      price: '',
      genre: 'Technology',
      stock: '20',
      ISBN: `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      description: '',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
      featured: false,
    });
    setIsBookModalOpen(true);
  };

  // Confirm Delete Book
  const handleConfirmDelete = async () => {
    if (!bookToDelete) return;
    try {
      const res = await api.delete(`/books/${bookToDelete._id}`);
      if (res.success) {
        success(res.message || 'Book deleted successfully');
        setBookToDelete(null);
        fetchBooks();
        fetchStats();
      }
    } catch (err) {
      error(err.message || 'Failed to delete book');
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await api.put(`/orders/${orderId}/status`, { status: newStatus });
      if (res.success) {
        success(`Order #${orderId.slice(-6)} status set to ${newStatus}`);
        fetchOrders();
        fetchStats();
      }
    } catch (err) {
      error(err.message || 'Failed to update order status');
    }
  };

  return (
    <div className="max-w-7xl" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Administrator Control Suite
          </span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '0.25rem' }}>
            Bookstore Management Dashboard
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a
            href="http://localhost:5000/api/docs"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem' }}
          >
            <ExternalLink size={16} /> Swagger API Docs
          </a>
          <button onClick={handleOpenCreate} className="btn btn-primary">
            <Plus size={18} /> Add New Book
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: '#ecfdf5', color: '#10b981', padding: '1rem', borderRadius: '12px' }}>
            <DollarSign size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Revenue</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)' }}>
              ${stats ? stats.totalRevenue.toFixed(2) : '0.00'}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: '#eef2ff', color: 'var(--primary)', padding: '1rem', borderRadius: '12px' }}>
            <BookOpen size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Books in Catalog</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)' }}>
              {stats ? stats.totalBooks : 0}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: '#fef3c7', color: '#f59e0b', padding: '1rem', borderRadius: '12px' }}>
            <ShoppingBag size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Orders</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)' }}>
              {stats ? stats.totalOrders : 0}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ background: '#f3e8ff', color: '#9333ea', padding: '1rem', borderRadius: '12px' }}>
            <Users size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Registered Users</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--secondary)' }}>
              {stats ? stats.totalUsers : 0}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '2px solid var(--border-light)', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('books')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'books' ? '3px solid var(--primary)' : '3px solid transparent',
            padding: '0.85rem 1.25rem',
            fontSize: '1rem',
            fontWeight: 700,
            color: activeTab === 'books' ? 'var(--primary)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '-2px',
          }}
        >
          <BookOpen size={18} /> Book Inventory Management
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'orders' ? '3px solid var(--primary)' : '3px solid transparent',
            padding: '0.85rem 1.25rem',
            fontSize: '1rem',
            fontWeight: 700,
            color: activeTab === 'orders' ? 'var(--primary)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '-2px',
          }}
        >
          <ShoppingBag size={18} /> Customer Orders & Fulfillment
        </button>
      </div>

      {/* Tab 1: Book Management */}
      {activeTab === 'books' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          {/* Search bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
            <div style={{ position: 'relative', maxWidth: '360px', width: '100%' }}>
              <input
                type="text"
                className="input"
                placeholder="Search catalog by title, author, ISBN..."
                value={bookSearch}
                onChange={(e) => {
                  setBookSearch(e.target.value);
                  setBookPage(1);
                }}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>

            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Showing {books.length} records
            </div>
          </div>

          {/* Books Table */}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Genre</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>ISBN</th>
                  <th>Rating</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {booksLoading ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      Loading books catalog...
                    </td>
                  </tr>
                ) : books.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      No books found in catalog. Click "Add New Book" to create one.
                    </td>
                  </tr>
                ) : (
                  books.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <img
                            src={b.image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f'}
                            alt={b.title}
                            style={{ width: '40px', height: '54px', objectFit: 'cover', borderRadius: '4px' }}
                          />
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--secondary)' }}>{b.title}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>by {b.author}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-primary">{b.genre}</span>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        ${Number(b.price).toFixed(2)}
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: b.stock <= 5 ? '#ef4444' : '#10b981' }}>
                          {b.stock} units {b.stock <= 5 && '⚠️'}
                        </span>
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{b.ISBN}</td>
                      <td>⭐ {b.rating || 4.5}</td>
                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => handleOpenEdit(b)}
                            className="btn btn-secondary btn-sm"
                            title="Edit Book"
                            style={{ padding: '6px 8px' }}
                          >
                            <Edit2 size={15} color="var(--primary)" />
                          </button>
                          <button
                            onClick={() => setBookToDelete(b)}
                            className="btn btn-secondary btn-sm"
                            title="Delete Book"
                            style={{ padding: '6px 8px', color: '#ef4444' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Book Pagination */}
          {bookTotalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                disabled={bookPage <= 1}
                onClick={() => setBookPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                Page {bookPage} of {bookTotalPages}
              </span>
              <button
                className="btn btn-secondary btn-sm"
                disabled={bookPage >= bookTotalPages}
                onClick={() => setBookPage((p) => Math.min(bookTotalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Order Management */}
      {activeTab === 'orders' && (
        <div className="card" style={{ padding: '1.5rem' }}>
          {/* Status filter */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Filter Status:</span>
              <select
                className="select"
                value={orderStatusFilter}
                onChange={(e) => {
                  setOrderStatusFilter(e.target.value);
                  setOrderPage(1);
                }}
                style={{ width: '160px' }}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Showing {orders.length} orders
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Info</th>
                  <th>Placed Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Fulfillment Status</th>
                </tr>
              </thead>
              <tbody>
                {ordersLoading ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      Loading customer orders...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      No orders found with status {orderStatusFilter}.
                    </td>
                  </tr>
                ) : (
                  orders.map((o) => (
                    <tr key={o._id}>
                      <td style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--secondary)' }}>
                        #{o._id.slice(-6)}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{o.customerDetails?.name || o.user?.name || 'Customer'}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{o.customerDetails?.email || o.user?.email}</div>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {new Date(o.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {o.items?.reduce((sum, it) => sum + it.quantity, 0)} books
                      </td>
                      <td style={{ fontWeight: 800, color: 'var(--primary)' }}>
                        ${Number(o.totalPrice).toFixed(2)}
                      </td>
                      <td>
                        <span className="badge badge-delivered" style={{ fontSize: '0.75rem' }}>
                          {o.paymentStatus}
                        </span>
                      </td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                          className="select"
                          style={{
                            padding: '0.35rem 0.65rem',
                            fontSize: '0.825rem',
                            fontWeight: 700,
                            width: '140px',
                            background:
                              o.status === 'Delivered'
                                ? 'var(--success-bg)'
                                : o.status === 'Shipped'
                                ? '#f3e8ff'
                                : o.status === 'Processing'
                                ? 'var(--info-bg)'
                                : o.status === 'Cancelled'
                                ? 'var(--danger-bg)'
                                : 'var(--warning-bg)',
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Orders Pagination */}
          {orderTotalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button
                className="btn btn-secondary btn-sm"
                disabled={orderPage <= 1}
                onClick={() => setOrderPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                Page {orderPage} of {orderTotalPages}
              </span>
              <button
                className="btn btn-secondary btn-sm"
                disabled={orderPage >= orderTotalPages}
                onClick={() => setOrderPage((p) => Math.min(orderTotalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Book Modal */}
      {isBookModalOpen && (
        <div className="modal-overlay" onClick={() => setIsBookModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '650px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)', margin: 0 }}>
                {editingBook ? `Edit Book: ${editingBook.title}` : 'Add New Book to Inventory'}
              </h3>
              <button onClick={() => setIsBookModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} style={{ padding: '1.5rem', maxHeight: '75vh', overflowY: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Book Title *</label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={bookFormData.title}
                    onChange={(e) => setBookFormData({ ...bookFormData, title: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Author Name *</label>
                  <input
                    type="text"
                    required
                    className="input"
                    value={bookFormData.author}
                    onChange={(e) => setBookFormData({ ...bookFormData, author: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    className="input"
                    value={bookFormData.price}
                    onChange={(e) => setBookFormData({ ...bookFormData, price: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Units *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    className="input"
                    value={bookFormData.stock}
                    onChange={(e) => setBookFormData({ ...bookFormData, stock: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Genre *</label>
                  <select
                    className="select"
                    value={bookFormData.genre}
                    onChange={(e) => setBookFormData({ ...bookFormData, genre: e.target.value })}
                  >
                    <option value="Technology">Technology</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                    <option value="Self-Help">Self-Help</option>
                    <option value="Finance">Finance</option>
                    <option value="Biography">Biography</option>
                    <option value="Mystery">Mystery</option>
                    <option value="Fantasy">Fantasy</option>
                    <option value="Psychology">Psychology</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">ISBN Identifier *</label>
                <input
                  type="text"
                  required
                  className="input"
                  placeholder="e.g. 978-0132350884"
                  value={bookFormData.ISBN}
                  onChange={(e) => setBookFormData({ ...bookFormData, ISBN: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Cover Image URL</label>
                <input
                  type="url"
                  className="input"
                  placeholder="https://..."
                  value={bookFormData.image}
                  onChange={(e) => setBookFormData({ ...bookFormData, image: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Book Description & Synopsis *</label>
                <textarea
                  rows="4"
                  required
                  className="textarea"
                  value={bookFormData.description}
                  onChange={(e) => setBookFormData({ ...bookFormData, description: e.target.value })}
                ></textarea>
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={bookFormData.featured}
                    onChange={(e) => setBookFormData({ ...bookFormData, featured: e.target.checked })}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                  />
                  Feature this book on Homepage carousel
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setIsBookModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBook ? 'Update Book' : 'Create Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Deletion */}
      <ConfirmModal
        isOpen={Boolean(bookToDelete)}
        title="Delete Book from Catalog?"
        message={`Are you sure you want to permanently delete "${bookToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete Book"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setBookToDelete(null)}
      />
    </div>
  );
};

export default AdminDashboard;
