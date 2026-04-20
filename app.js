const express = require('express');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const userRoutes = require('./routes/users');
const auditLogRoutes = require('./routes/auditLogs');
const { dbsync, connectionCheck } = require('./models/dbmodel');

const app = express();

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Multi-Tenant SaaS API',
      version: '1.0.0',
      description: 'API documentation for the Multi-Tenant SaaS Backend',
    },
    servers: [
      {
        url: 'http://localhost:3000',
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
    },
  },
  apis: ['./routes/*.js'], // Path to the API docs
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

dbsync().catch((err) => {
  console.error('Failed to sync database:', err.message);
});
// Basic middleware
app.use(morgan('dev'));
app.use(express.json());

// Simple health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/health/db', async (req, res) => {
  try {
    const result = await connectionCheck();
    return res.json({ status: 'ok', db: 'connected', serverTime: result[0].now });
  } catch (err) {
    return res.status(500).json({ status: 'error', db: 'disconnected', error: err.message });
  }
});

// API routes
app.use('/auth', authRoutes);
app.use('/projects', projectRoutes);
app.use('/users', userRoutes);
app.use('/audit-logs', auditLogRoutes);

// Fallback 404 for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not found' });
});

// Generic error handler (JSON)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
  });
});

module.exports = app;
