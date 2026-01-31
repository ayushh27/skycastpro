import { Router } from 'express';
import { query } from 'express-validator';
import { weatherService } from './weatherService.js';
import { weatherCache } from './cache.js';
import { validateRequest, asyncHandler } from './middleware.js';
import { ApiError } from './errors.js';

const router = Router();

/**
 * @route GET /api/weather
 * @description Get current weather by city name
 * @query {string} city - City name (required)
 * @returns {object} Weather data
 */
router.get(
    '/weather',
    [
        query('city')
            .trim()
            .notEmpty()
            .withMessage('City name is required')
            .isLength({ min: 2, max: 100 })
            .withMessage('City name must be between 2 and 100 characters')
            .matches(/^[a-zA-Z\s\-',\.]+$/)
            .withMessage('City name contains invalid characters'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const { city } = req.query;
        const data = await weatherService.getWeatherByCity(city);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/weather/coords
 * @description Get current weather by coordinates (Geolocation endpoint)
 * @query {number} lat - Latitude (required, -90 to 90)
 * @query {number} lon - Longitude (required, -180 to 180)
 * @returns {object} Weather data
 */
router.get(
    '/weather/coords',
    [
        query('lat')
            .trim()
            .notEmpty()
            .withMessage('Latitude is required')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Latitude must be between -90 and 90'),
        query('lon')
            .trim()
            .notEmpty()
            .withMessage('Longitude is required')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Longitude must be between -180 and 180'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const lat = parseFloat(req.query.lat);
        const lon = parseFloat(req.query.lon);

        const data = await weatherService.getWeatherByCoords(lat, lon);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/forecast
 * @description Get 5-day forecast by city name
 * @query {string} city - City name (required)
 * @returns {object} Forecast data
 */
router.get(
    '/forecast',
    [
        query('city')
            .trim()
            .notEmpty()
            .withMessage('City name is required')
            .isLength({ min: 2, max: 100 })
            .withMessage('City name must be between 2 and 100 characters')
            .matches(/^[a-zA-Z\s\-',\.]+$/)
            .withMessage('City name contains invalid characters'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const { city } = req.query;
        const data = await weatherService.getForecastByCity(city);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/forecast/coords
 * @description Get 5-day forecast by coordinates
 * @query {number} lat - Latitude (required)
 * @query {number} lon - Longitude (required)
 * @returns {object} Forecast data
 */
router.get(
    '/forecast/coords',
    [
        query('lat')
            .trim()
            .notEmpty()
            .withMessage('Latitude is required')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Latitude must be between -90 and 90'),
        query('lon')
            .trim()
            .notEmpty()
            .withMessage('Longitude is required')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Longitude must be between -180 and 180'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const lat = parseFloat(req.query.lat);
        const lon = parseFloat(req.query.lon);

        const data = await weatherService.getForecastByCoords(lat, lon);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/complete
 * @description Get current weather AND forecast by city
 * @query {string} city - City name (required)
 * @returns {object} Combined weather and forecast data
 */
router.get(
    '/complete',
    [
        query('city')
            .trim()
            .notEmpty()
            .withMessage('City name is required')
            .isLength({ min: 2, max: 100 })
            .withMessage('City name must be between 2 and 100 characters'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const { city } = req.query;
        const data = await weatherService.getCompleteWeatherByCity(city);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/complete/coords
 * @description Get current weather AND forecast by coordinates
 * @query {number} lat - Latitude (required)
 * @query {number} lon - Longitude (required)
 * @returns {object} Combined weather and forecast data
 */
router.get(
    '/complete/coords',
    [
        query('lat')
            .trim()
            .notEmpty()
            .withMessage('Latitude is required')
            .isFloat({ min: -90, max: 90 })
            .withMessage('Latitude must be between -90 and 90'),
        query('lon')
            .trim()
            .notEmpty()
            .withMessage('Longitude is required')
            .isFloat({ min: -180, max: 180 })
            .withMessage('Longitude must be between -180 and 180'),
    ],
    validateRequest,
    asyncHandler(async (req, res) => {
        const lat = parseFloat(req.query.lat);
        const lon = parseFloat(req.query.lon);

        const data = await weatherService.getCompleteWeatherByCoords(lat, lon);

        res.json({
            success: true,
            data,
        });
    })
);

/**
 * @route GET /api/cache/stats
 * @description Get cache statistics (dev only)
 * @returns {object} Cache stats
 */
router.get('/cache/stats', (req, res) => {
    const stats = weatherCache.getStats();
    const keys = weatherCache.getKeys();

    res.json({
        success: true,
        data: {
            ...stats,
            keys,
            keyCount: keys.length,
        },
    });
});

/**
 * @route DELETE /api/cache
 * @description Clear all cache (dev only)
 * @returns {object} Success message
 */
router.delete('/cache', (req, res) => {
    weatherCache.flush();

    res.json({
        success: true,
        message: 'Cache cleared',
    });
});

/**
 * @route GET /api/health
 * @description Health check endpoint
 * @returns {object} Health status
 */
router.get('/health', (req, res) => {
    res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

export default router;
