import swaggerUi from 'swagger-ui-express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Enterprise E-Commerce REST API',
    version: '1.0.0',
    description:
      'Production-grade E-Commerce REST API built with Node.js, Express, and MongoDB. Features RBAC, atomic order transactions, token rotation, Razorpay payment processing, and single-query landing aggregations.',
    contact: {
      name: 'API Support',
      email: 'support@ecom.com',
    },
  },
  servers: [
    {
      url: '/api/v1',
      description: 'API v1 Base URL',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Provide JWT Access Token in the Authorization header (Format: Bearer <token>)',
      },
    },
    schemas: {
      ApiResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          statusCode: { type: 'integer', example: 200 },
          message: { type: 'string', example: 'Operation completed successfully' },
          data: { type: 'object' },
        },
      },
      ApiError: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          statusCode: { type: 'integer', example: 400 },
          message: { type: 'string', example: 'Validation Error' },
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: { type: 'string' },
                message: { type: 'string' },
              },
            },
          },
        },
      },
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '60d0fe4f5311236168a109ca' },
          name: { type: 'string', example: 'John Doe' },
          email: { type: 'string', example: 'john@example.com' },
          role: { type: 'string', enum: ['ADMIN', 'SELLER', 'CUSTOMER'], example: 'CUSTOMER' },
          phone: { type: 'string', example: '+91 9876543210' },
          isEmailVerified: { type: 'boolean', example: true },
          isActive: { type: 'boolean', example: true },
        },
      },
      Product: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          title: { type: 'string', example: 'Wireless Noise Canceling Headphones' },
          slug: { type: 'string', example: 'wireless-noise-canceling-headphones-wh-1000' },
          sku: { type: 'string', example: 'SONY-WH1000XM5' },
          description: { type: 'string' },
          price: { type: 'number', example: 29990 },
          discountPrice: { type: 'number', example: 26990 },
          stock: { type: 'integer', example: 45 },
          ratings: {
            type: 'object',
            properties: {
              average: { type: 'number', example: 4.8 },
              count: { type: 'integer', example: 120 },
            },
          },
        },
      },
    },
  },
  paths: {
    '/health': {
      get: {
        summary: 'System health check',
        tags: ['Health'],
        responses: {
          200: {
            description: 'Server is healthy',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiResponse' } } },
          },
        },
      },
    },
    '/auth/register': {
      post: {
        summary: 'Register a new customer or seller',
        tags: ['Auth'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                  name: { type: 'string', example: 'Jane Doe' },
                  email: { type: 'string', example: 'jane@example.com' },
                  password: { type: 'string', example: 'SecureP@ss123' },
                  role: { type: 'string', enum: ['CUSTOMER', 'SELLER'], default: 'CUSTOMER' },
                  phone: { type: 'string', example: '+919876543210' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'User registered successfully' },
          400: { description: 'Validation Error' },
          409: { description: 'Email already exists' },
        },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Authenticate and receive JWT tokens',
        tags: ['Auth'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'admin@ecom.com' },
                  password: { type: 'string', example: 'Admin@123456' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Logged in successfully' },
          401: { description: 'Invalid email or password' },
        },
      },
    },
    '/auth/refresh-token': {
      post: {
        summary: 'Rotate and refresh JWT access token',
        tags: ['Auth'],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  refreshToken: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Token refreshed successfully' },
          401: { description: 'Invalid or revoked refresh token' },
        },
      },
    },
    '/home': {
      get: {
        summary: 'Get single-roundtrip faceted landing page payload',
        tags: ['Home'],
        responses: {
          200: { description: 'Aggregated banners, categories, featured, top-selling, and new arrivals' },
        },
      },
    },
    '/products': {
      get: {
        summary: 'Search and filter product catalog',
        tags: ['Products'],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'category', in: 'query', schema: { type: 'string' } },
          { name: 'brand', in: 'query', schema: { type: 'string' } },
          { name: 'minPrice', in: 'query', schema: { type: 'number' } },
          { name: 'maxPrice', in: 'query', schema: { type: 'number' } },
          { name: 'minRating', in: 'query', schema: { type: 'number' } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', enum: ['newest', 'oldest', 'price_asc', 'price_desc', 'rating', 'popular'] } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 12 } },
        ],
        responses: {
          200: { description: 'Paginated product list' },
        },
      },
    },
    '/cart': {
      get: {
        summary: 'Get active user cart with live price/stock validation',
        tags: ['Cart'],
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Cart payload' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/orders': {
      post: {
        summary: 'Place order atomically with database transaction & stock decrement',
        tags: ['Orders'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['shippingAddress'],
                properties: {
                  shippingAddress: {
                    type: 'object',
                    required: ['recipientName', 'street', 'city', 'state', 'postalCode', 'phone'],
                    properties: {
                      recipientName: { type: 'string' },
                      street: { type: 'string' },
                      city: { type: 'string' },
                      state: { type: 'string' },
                      postalCode: { type: 'string' },
                      country: { type: 'string', default: 'India' },
                      phone: { type: 'string' },
                    },
                  },
                  paymentProvider: { type: 'string', enum: ['RAZORPAY', 'COD'], default: 'RAZORPAY' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Order created successfully' },
        },
      },
    },
    '/dashboard/admin': {
      get: {
        summary: 'Get Platform Analytics (Admin only)',
        tags: ['Dashboard'],
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Platform GMV, sales trends, user metrics' },
          403: { description: 'Forbidden' },
        },
      },
    },
    '/dashboard/seller': {
      get: {
        summary: 'Get Seller Analytics (Seller only)',
        tags: ['Dashboard'],
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Revenue, inventory alerts, recent orders' },
          403: { description: 'Forbidden' },
        },
      },
    },
  },
};

export const serveSwagger = swaggerUi.serve;
export const setupSwagger = swaggerUi.setup(swaggerDocument, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'E-Commerce REST API Docs',
});

export default {
  serveSwagger,
  setupSwagger,
  swaggerDocument,
};
