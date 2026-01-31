import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import config, { validateConfig } from './config.js';
import routes from './routes.js';
import { errorHandler, notFoundHandler, requestLogger } from './middleware.js';

// Validate configuration
validateConfig();

// Create Express app
const app = express();

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, Postman, etc.)
        if (!origin) return callback(null, true);

        if (config.allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.warn(`⚠️  Blocked CORS request from: ${origin}`);
            callback(null, false);
        }
    },
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: config.rateLimitWindowMs,
    max: config.rateLimitMaxRequests,
    message: {
        success: false,
        error: {
            code: 'RATE_LIMITED',
            message: 'Too many requests. Please try again later.',
        },
    },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api', limiter);

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Request logging
app.use(requestLogger);

// API routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'SkyCast Pro API',
        version: '1.0.0',
        description: 'Weather API proxy server',
        endpoints: {
            weather: '/api/weather?city=<city>',
            weatherByCoords: '/api/weather/coords?lat=<lat>&lon=<lon>',
            forecast: '/api/forecast?city=<city>',
            forecastByCoords: '/api/forecast/coords?lat=<lat>&lon=<lon>',
            complete: '/api/complete?city=<city>',
            completeByCoords: '/api/complete/coords?lat=<lat>&lon=<lon>',
            health: '/api/health',
            cacheStats: '/api/cache/stats',
        },
        documentation: 'https://github.com/your-repo/skycast-pro',
    });
});

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const server = app.listen(config.port, () => {
    console.log('');
    console.log('🌤️  SkyCast Pro API Server');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`🚀 Server running on port ${config.port}`);
    console.log(`📍 Environment: ${config.nodeEnv}`);
    console.log(`🔐 CORS origins: ${config.allowedOrigins.join(', ')}`);
    console.log(`⏱️  Cache TTL: ${config.cacheTTL}s`);
    console.log(`🛡️  Rate limit: ${config.rateLimitMaxRequests} requests per ${config.rateLimitWindowMs / 1000 / 60} min`);
    console.log('');
    console.log('📡 Endpoints:');
    console.log(`   GET http://localhost:${config.port}/api/weather?city=London`);
    console.log(`   GET http://localhost:${config.port}/api/weather/coords?lat=51.5&lon=-0.12`);
    console.log(`   GET http://localhost:${config.port}/api/forecast?city=London`);
    console.log(`   GET http://localhost:${config.port}/api/complete?city=London`);
    console.log(`   GET http://localhost:${config.port}/api/health`);
    console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('📴 SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('👋 Server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('📴 SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('👋 Server closed');
        process.exit(0);
    });
});

export default app;
