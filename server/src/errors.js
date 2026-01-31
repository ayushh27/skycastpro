/**
 * Custom API Error class for consistent error handling
 */
export class ApiError extends Error {
    constructor(statusCode, message, details = null) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }

    /**
     * Create a 400 Bad Request error
     */
    static badRequest(message, details = null) {
        return new ApiError(400, message, details);
    }

    /**
     * Create a 401 Unauthorized error
     */
    static unauthorized(message = 'Unauthorized') {
        return new ApiError(401, message);
    }

    /**
     * Create a 404 Not Found error
     */
    static notFound(message = 'Resource not found') {
        return new ApiError(404, message);
    }

    /**
     * Create a 422 Validation Error
     */
    static validationError(message, errors = []) {
        return new ApiError(422, message, { errors });
    }

    /**
     * Create a 429 Too Many Requests error
     */
    static tooManyRequests(message = 'Too many requests') {
        return new ApiError(429, message);
    }

    /**
     * Create a 500 Internal Server Error
     */
    static internal(message = 'Internal server error') {
        return new ApiError(500, message);
    }

    /**
     * Create a 502 Bad Gateway error (for upstream API failures)
     */
    static badGateway(message = 'External API error') {
        return new ApiError(502, message);
    }

    /**
     * Create a 503 Service Unavailable error
     */
    static serviceUnavailable(message = 'Service temporarily unavailable') {
        return new ApiError(503, message);
    }
}

/**
 * Convert OpenWeatherMap API errors to ApiError
 * @param {number} statusCode - HTTP status code from OpenWeather
 * @param {string} message - Error message from OpenWeather
 * @returns {ApiError}
 */
export function mapOpenWeatherError(statusCode, message) {
    switch (statusCode) {
        case 401:
            return ApiError.unauthorized('Invalid API key');
        case 404:
            return ApiError.notFound('City not found. Please check the spelling and try again.');
        case 429:
            return ApiError.tooManyRequests('API rate limit exceeded. Please try again later.');
        default:
            return ApiError.badGateway(`Weather service error: ${message}`);
    }
}

export default ApiError;
