const swaggerDoc = {
  openapi: '3.0.0',
  info: {
    title: 'Bookstore Management System API',
    version: '1.0.0',
    description:
      'Full-Stack Bookstore Management System REST API built with Node.js, Express, and MongoDB. Supports User Authentication, Role-Based Access Control (Admin & Customer), Book Inventory Management (CRUD, Search, Filter, Pagination), Order Placement and Fulfillment Tracking, and Sales Analytics.',
    contact: {
      name: 'Ambuj Yadav',
      email: 'yadavambuj503@gmail.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000/api',
      description: 'Local Express Server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          name: { type: 'string', example: 'Ambuj Yadav' },
          email: { type: 'string', example: 'admin@bookstore.com' },
          role: { type: 'string', enum: ['customer', 'admin'], example: 'admin' },
        },
      },
      Book: {
        type: 'object',
        required: ['title', 'author', 'price', 'genre', 'stock', 'ISBN', 'description'],
        properties: {
          _id: { type: 'string' },
          title: { type: 'string', example: 'The Great Gatsby' },
          author: { type: 'string', example: 'F. Scott Fitzgerald' },
          price: { type: 'number', example: 14.99 },
          genre: { type: 'string', example: 'Fiction' },
          stock: { type: 'integer', example: 45 },
          ISBN: { type: 'string', example: '978-0743273565' },
          description: { type: 'string', example: 'A classic novel of the Jazz Age...' },
          image: { type: 'string', example: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f' },
          rating: { type: 'number', example: 4.8 },
          featured: { type: 'boolean', example: true },
        },
      },
      Order: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          user: { type: 'string' },
          customerDetails: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              email: { type: 'string' },
              address: {
                type: 'object',
                properties: {
                  street: { type: 'string' },
                  city: { type: 'string' },
                  zipCode: { type: 'string' },
                },
              },
            },
          },
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                book: { type: 'string' },
                title: { type: 'string' },
                quantity: { type: 'integer' },
                price: { type: 'number' },
              },
            },
          },
          totalPrice: { type: 'number', example: 44.97 },
          status: {
            type: 'string',
            enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
            example: 'Pending',
          },
          paymentStatus: {
            type: 'string',
            enum: ['Pending', 'Completed', 'Failed'],
            example: 'Completed',
          },
        },
      },
    },
  },
  paths: {
    '/register': {
      post: {
        summary: 'Register a new user',
        tags: ['Users & Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string', example: 'John Doe' },
                  email: { type: 'string', example: 'john@example.com' },
                  password: { type: 'string', example: 'password123' },
                  role: { type: 'string', enum: ['customer', 'admin'], default: 'customer' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'User successfully created, JWT token returned' },
          400: { description: 'Invalid input or user already exists' },
        },
      },
    },
    '/login': {
      post: {
        summary: 'Login user & get JWT token',
        tags: ['Users & Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'admin@bookstore.com' },
                  password: { type: 'string', example: 'admin123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Login successful with token and user profile' },
          401: { description: 'Invalid email or password' },
        },
      },
    },
    '/books': {
      get: {
        summary: 'List books with search, filter, and pagination',
        tags: ['Books'],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Search term' },
          { name: 'genre', in: 'query', schema: { type: 'string' }, description: 'Filter by genre' },
          { name: 'minPrice', in: 'query', schema: { type: 'number' }, description: 'Minimum price' },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' }, description: 'Maximum price' },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 12 } },
          { name: 'sort', in: 'query', schema: { type: 'string', enum: ['price-asc', 'price-desc', 'rating', 'newest'] } },
        ],
        responses: {
          200: { description: 'Array of books and pagination info' },
        },
      },
      post: {
        summary: 'Add a new book (Admin only)',
        tags: ['Books'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Book' },
            },
          },
        },
        responses: {
          201: { description: 'Book created successfully' },
          401: { description: 'Unauthorized' },
          403: { description: 'Forbidden - Admin only' },
        },
      },
    },
    '/books/{id}': {
      get: {
        summary: 'Get single book details',
        tags: ['Books'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Book details' },
          404: { description: 'Book not found' },
        },
      },
      put: {
        summary: 'Update book details (Admin only)',
        tags: ['Books'],
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Book' } } },
        },
        responses: {
          200: { description: 'Book updated successfully' },
          404: { description: 'Book not found' },
        },
      },
      delete: {
        summary: 'Delete a book (Admin only)',
        tags: ['Books'],
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Book deleted' },
          404: { description: 'Book not found' },
        },
      },
    },
    '/orders': {
      get: {
        summary: 'Get all orders (Admin only)',
        tags: ['Orders'],
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'status', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          200: { description: 'List of all customer orders' },
        },
      },
      post: {
        summary: 'Create a new order',
        tags: ['Orders'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['items', 'customerDetails'],
                properties: {
                  items: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        book: { type: 'string' },
                        quantity: { type: 'integer', default: 1 },
                      },
                    },
                  },
                  customerDetails: {
                    type: 'object',
                    properties: {
                      name: { type: 'string' },
                      email: { type: 'string' },
                      address: {
                        type: 'object',
                        properties: {
                          street: { type: 'string' },
                          city: { type: 'string' },
                          zipCode: { type: 'string' },
                        },
                      },
                    },
                  },
                  paymentMethod: { type: 'string', example: 'Credit Card' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Order successfully created and stock deducted' },
        },
      },
    },
    '/orders/{id}': {
      get: {
        summary: 'Get order by ID',
        tags: ['Orders'],
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Order details' },
        },
      },
    },
    '/orders/{id}/status': {
      put: {
        summary: 'Update order status (Admin only)',
        tags: ['Orders'],
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  status: {
                    type: 'string',
                    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
                  },
                  paymentStatus: {
                    type: 'string',
                    enum: ['Pending', 'Completed', 'Failed'],
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Order status updated' },
        },
      },
    },
  },
};

module.exports = swaggerDoc;
