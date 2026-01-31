import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '.env') });

/**
 * Server configuration from environment variables
 */
export const config = {
    // Server
    port: parseInt(process.env.PORT || '3001', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
    isDev: process.env.NODE_ENV !== 'production',

    // Weather API
    weatherApiKey: process.env.WEATHER_API_KEY || '',
    weatherApiBaseUrl: process.env.WEATHER_API_BASE_URL || 'https://api.openweathermap.org/data/2.5',

    // Cache (in seconds)
    cacheTTL: parseInt(process.env.CACHE_TTL || '600', 10),
    cacheCheckPeriod: parseInt(process.env.CACHE_CHECK_PERIOD || '120', 10),

    // Rate Limiting
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),

    // CORS
    allowedOrigins: (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(','),
};

/**
 * Validate required configuration
 */
export function validateConfig() {
    const errors = [];

    if (!config.weatherApiKey || config.weatherApiKey === 'your_openweathermap_api_key_here') {
        errors.push('WEATHER_API_KEY is required');
    }

    if (errors.length > 0) {
        console.error('❌ Configuration errors:');
        errors.forEach((err) => console.error(`   - ${err}`));
        process.exit(1);
    }

    console.log('✅ Configuration validated');
}

export default config;
