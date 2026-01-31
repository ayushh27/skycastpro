import NodeCache from 'node-cache';
import config from './config.js';

/**
 * In-memory cache for weather data
 * 
 * Uses node-cache for efficient caching with automatic expiration.
 * Each city's weather data is cached for a configurable duration.
 */
class WeatherCache {
    constructor() {
        this.cache = new NodeCache({
            stdTTL: config.cacheTTL,           // Default TTL in seconds
            checkperiod: config.cacheCheckPeriod, // Check for expired keys every N seconds
            useClones: false,                   // Don't clone objects (faster)
            deleteOnExpire: true,               // Automatically delete expired keys
        });

        // Log cache statistics in development
        if (config.isDev) {
            this.cache.on('expired', (key) => {
                console.log(`🗑️  Cache expired: ${key}`);
            });
        }

        console.log(`📦 Cache initialized (TTL: ${config.cacheTTL}s)`);
    }

    /**
     * Generate a cache key for city-based requests
     * @param {string} city - City name
     * @param {string} [type='weather'] - Request type (weather, forecast)
     * @returns {string} Cache key
     */
    getCityKey(city, type = 'weather') {
        return `city:${type}:${city.toLowerCase().trim()}`;
    }

    /**
     * Generate a cache key for coordinate-based requests
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @param {string} [type='weather'] - Request type (weather, forecast)
     * @returns {string} Cache key
     */
    getCoordKey(lat, lon, type = 'weather') {
        // Round to 2 decimal places for cache efficiency
        const roundedLat = Math.round(lat * 100) / 100;
        const roundedLon = Math.round(lon * 100) / 100;
        return `coord:${type}:${roundedLat},${roundedLon}`;
    }

    /**
     * Get data from cache
     * @param {string} key - Cache key
     * @returns {any|undefined} Cached data or undefined
     */
    get(key) {
        const data = this.cache.get(key);
        if (data) {
            console.log(`✅ Cache HIT: ${key}`);
        } else {
            console.log(`❌ Cache MISS: ${key}`);
        }
        return data;
    }

    /**
     * Set data in cache
     * @param {string} key - Cache key
     * @param {any} data - Data to cache
     * @param {number} [ttl] - Optional custom TTL in seconds
     * @returns {boolean} Success status
     */
    set(key, data, ttl) {
        const success = ttl
            ? this.cache.set(key, data, ttl)
            : this.cache.set(key, data);

        if (success) {
            console.log(`💾 Cache SET: ${key}`);
        }
        return success;
    }

    /**
     * Delete a specific key from cache
     * @param {string} key - Cache key
     * @returns {number} Number of deleted keys
     */
    delete(key) {
        return this.cache.del(key);
    }

    /**
     * Clear all cached data
     */
    flush() {
        this.cache.flushAll();
        console.log('🧹 Cache flushed');
    }

    /**
     * Get cache statistics
     * @returns {object} Cache stats
     */
    getStats() {
        return this.cache.getStats();
    }

    /**
     * Get all cached keys
     * @returns {string[]} Array of cache keys
     */
    getKeys() {
        return this.cache.keys();
    }
}

// Singleton instance
export const weatherCache = new WeatherCache();
export default weatherCache;
