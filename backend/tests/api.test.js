const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const User = require('../models/User');
const Book = require('../models/Book');
const Order = require('../models/Order');

let adminToken;
let customerToken;
let sampleBookId;
let sampleOrderId;

beforeAll(async () => {
  // Connect to test database or existing cluster
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI);
  }

  // Clean test artifacts with prefix test_
  await User.deleteMany({ email: /test_/ });
  await Book.deleteMany({ ISBN: /TEST-/ });
  await Order.deleteMany({ 'customerDetails.email': /test_/ });

  // Create admin test user
  const adminRes = await request(app).post('/api/register').send({
    name: 'Test Admin',
    email: 'test_admin@bookstore.com',
    password: 'password123',
    role: 'admin',
  });
  adminToken = adminRes.body.token;

  // Create customer test user
  const customerRes = await request(app).post('/api/register').send({
    name: 'Test Customer',
    email: 'test_customer@bookstore.com',
    password: 'password123',
    role: 'customer',
  });
  customerToken = customerRes.body.token;

  // Create sample book for testing
  const bookRes = await request(app)
    .post('/api/books')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      title: 'Jest Testing in Node.js',
      author: 'Test Author',
      price: 29.99,
      genre: 'Technology',
      stock: 10,
      ISBN: 'TEST-978-0132350884',
      description: 'Comprehensive guide to unit and integration testing in Node.js.',
      featured: true,
    });
  sampleBookId = bookRes.body.book._id;
});

afterAll(async () => {
  // Clean up test data
  await User.deleteMany({ email: /test_/ });
  await Book.deleteMany({ ISBN: /TEST-/ });
  await Order.deleteMany({ 'customerDetails.email': /test_/ });
  await mongoose.connection.close();
});

describe('1. Authentication Endpoints', () => {
  it('should login successfully with valid credentials', async () => {
    const res = await request(app).post('/api/login').send({
      email: 'test_admin@bookstore.com',
      password: 'password123',
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.role).toBe('admin');
  });

  it('should fail login with wrong password', async () => {
    const res = await request(app).post('/api/login').send({
      email: 'test_admin@bookstore.com',
      password: 'wrongPassword',
    });
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('should retrieve current user profile with token', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${customerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe('test_customer@bookstore.com');
  });
});

describe('2. Books Endpoints', () => {
  it('should get list of books with pagination', async () => {
    const res = await request(app).get('/api/books?page=1&limit=5');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.books)).toBe(true);
  });

  it('should get single book by ID', async () => {
    const res = await request(app).get(`/api/books/${sampleBookId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.book.title).toBe('Jest Testing in Node.js');
  });

  it('should forbid non-admin from creating books', async () => {
    const res = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        title: 'Unauthorized Book',
        author: 'Hacker',
        price: 19.99,
        genre: 'Fiction',
        stock: 5,
        ISBN: 'TEST-UNAUTH-001',
        description: 'Should fail',
      });
    expect(res.statusCode).toBe(403);
  });

  it('should update a book as admin', async () => {
    const res = await request(app)
      .put(`/api/books/${sampleBookId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        price: 24.99,
        stock: 15,
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.book.price).toBe(24.99);
    expect(res.body.book.stock).toBe(15);
  });
});

describe('3. Orders Endpoints', () => {
  it('should create an order as customer and deduct stock', async () => {
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        items: [{ book: sampleBookId, quantity: 2 }],
        customerDetails: {
          name: 'Test Customer',
          email: 'test_customer@bookstore.com',
          phone: '+91 9999999999',
          address: {
            street: '123 Testing Lane',
            city: 'Bengaluru',
            zipCode: '560001',
          },
        },
        paymentMethod: 'Credit Card',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.order.status).toBe('Pending');
    sampleOrderId = res.body.order._id;

    // Verify stock was reduced from 15 to 13
    const bookCheck = await Book.findById(sampleBookId);
    expect(bookCheck.stock).toBe(13);
  });

  it('should allow customer to get their orders', async () => {
    const res = await request(app)
      .get('/api/orders/my-orders')
      .set('Authorization', `Bearer ${customerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.orders.length).toBeGreaterThan(0);
  });

  it('should allow admin to update order status', async () => {
    const res = await request(app)
      .put(`/api/orders/${sampleOrderId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Delivered', paymentStatus: 'Completed' });
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.order.status).toBe('Delivered');
  });
});
