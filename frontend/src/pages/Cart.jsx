import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, shipping, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <div style={{ background: '#f1f5f9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <ShoppingBag size={40} color="#94a3b8" />
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '0.75rem' }}>
          Your Shopping Cart is Empty
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem', maxWidth: '420px', margin: '0 auto 2rem' }}>
          Looks like you haven't added any books yet. Explore our bestselling catalog and discover your next read!
        </p>
        <Link to="/books" className="btn btn-primary" style={{ padding: '0.8rem 1.75rem' }}>
          Start Browsing Books <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '2rem' }}>
        Shopping Cart ({cart.length} unique {cart.length === 1 ? 'item' : 'items'})
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'start' }}>
        {/* Cart Items Table */}
        <div style={{ flex: 2 }}>
          <div className="card" style={{ padding: '1rem' }}>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Book Details</th>
                    <th>Price</th>
                    <th style={{ textAlign: 'center' }}>Quantity</th>
                    <th style={{ textAlign: 'right' }}>Total</th>
                    <th style={{ textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: '56px', height: '76px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                          <div>
                            <Link to={`/books/${item._id}`} style={{ fontWeight: 700, color: 'var(--secondary)' }}>
                              {item.title}
                            </Link>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              by {item.author}
                            </div>
                            <span className="badge badge-primary" style={{ fontSize: '0.7rem', marginTop: '4px' }}>
                              {item.genre}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td style={{ fontWeight: 600 }}>
                        ${Number(item.price).toFixed(2)}
                      </td>

                      <td style={{ textAlign: 'center' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: '6px' }}>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            style={{ padding: '0.35rem 0.65rem', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700 }}
                          >
                            -
                          </button>
                          <span style={{ width: '28px', textAlign: 'center', fontWeight: 600, fontSize: '0.85rem' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            style={{ padding: '0.35rem 0.65rem', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700 }}
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--primary)' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>

                      <td style={{ textAlign: 'center' }}>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444', padding: '6px' }}
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <Link to="/books" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
              <button onClick={clearCart} className="btn btn-secondary btn-sm" style={{ color: '#ef4444' }}>
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div style={{ flex: 1 }}>
          <div className="card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '1.25rem' }}>
              Order Summary
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '0.925rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Estimated Shipping</span>
                <span style={{ fontWeight: 600, color: shipping === 0 ? 'var(--success)' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: '#f8fafc', padding: '0.5rem', borderRadius: '6px' }}>
                  💡 Add ${(50 - subtotal).toFixed(2)} more to unlock free shipping!
                </p>
              )}
            </div>

            <div style={{ borderTop: '2px dashed var(--border-light)', paddingTop: '1.25rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--secondary)' }}>Total Amount</span>
              <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn btn-primary btn-block"
              style={{ padding: '0.85rem' }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
