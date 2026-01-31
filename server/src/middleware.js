import { validationResult } from 'express-validator';
import { ApiError } from './errors.js';
import config from './config.js';

/**
 * Validation middleware - checks express-validator results
 */
export function validateRequest(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const errorDetails = errors.array().map((err) => ({
            field: err.path,
            message: err.msg,
            value: err.value,
        }));

        return res.status(422).json({
            success: false,
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Invalid request parameters',
                details: errorDetails,
            },
        });
    }

    next();
}

/**
 * Global error handler middleware
 */
export function errorHandler(err, req, res, next) {
    // Log error in development
    if (config.isDev) {
        console.error('❌ Error:', err);
    }

    // Handle ApiError instances
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                code: getErrorCode(err.statusCode),
                message: err.message,
                details: err.details,
            },
        });
    }

    // Handle validation errors from express-validator
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            success: false,
            error: {
                code: 'INVALID_JSON',
                message: 'Invalid JSON in request body',
            },
        });
    }

    // Handle unknown errors
    const statusCode = err.statusCode || 500;
    const message = config.isDev ? err.message : 'An unexpected error occurred';

    return res.status(statusCode).json({
        success: false,
        error: {
            code: 'INTERNAL_ERROR',
            message,
            ...(config.isDev && { stack: err.stack }),
        },
    });
}

/**
 * 404 Not Found handler
 */
export function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        error: {
            code: 'NOT_FOUND',
            message: `Route ${req.method} ${req.path} not found`,
        },
    });
}

/**
 * Get error code from HTTP status
 */
function getErrorCode(statusCode) {
    const codes = {
        400: 'BAD_REQUEST',
        401: 'UNAUTHORIZED',
        403: 'FORBIDDEN',
        404: 'NOT_FOUND',
        422: 'VALIDATION_ERROR',
        429: 'RATE_LIMITED',
        500: 'INTERNAL_ERROR',
        502: 'BAD_GATEWAY',
        503: 'SERVICE_UNAVAILABLE',
    };
    return codes[statusCode] || 'ERROR';
}

/**
 * Async handler wrapper - catches async errors
 */
export function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

/**
 * Request logger middleware
 */
export function requestLogger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const status = res.statusCode;
        const statusIcon = status >= 400 ? '❌' : '✅';

        console.log(
            `${statusIcon} ${req.method} ${req.path} - ${status} (${duration}ms)`
        );
    });

    next();
}
