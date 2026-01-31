import config from './config.js';
import { weatherCache } from './cache.js';
import { ApiError, mapOpenWeatherError } from './errors.js';

/**
 * Weather Service
 * 
 * Handles all interactions with the OpenWeatherMap API.
 * Includes caching, error handling, and data sanitization.
 */
class WeatherService {
    constructor() {
        this.baseUrl = config.weatherApiBaseUrl;
        this.apiKey = config.weatherApiKey;
    }

    /**
     * Make a request to OpenWeatherMap API
     * @param {string} endpoint - API endpoint
     * @param {object} params - Query parameters
     * @returns {Promise<object>} API response data
     */
    async fetchFromApi(endpoint, params = {}) {
        const url = new URL(`${this.baseUrl}${endpoint}`);

        // Add API key and default parameters
        url.searchParams.append('appid', this.apiKey);
        url.searchParams.append('units', 'metric');

        // Add custom parameters
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.append(key, value);
            }
        });

        console.log(`🌐 API Request: ${url.toString().replace(this.apiKey, '***')}`);

        try {
            const response = await fetch(url.toString());
            const data = await response.json();

            if (!response.ok) {
                throw mapOpenWeatherError(response.status, data.message || 'Unknown error');
            }

            return data;
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }

            // Network or parsing errors
            throw ApiError.badGateway(`Failed to fetch weather data: ${error.message}`);
        }
    }

    /**
     * Get current weather by city name
     * @param {string} city - City name
     * @returns {Promise<object>} Sanitized weather data
     */
    async getWeatherByCity(city) {
        const cacheKey = weatherCache.getCityKey(city, 'weather');

        // Check cache first
        const cached = weatherCache.get(cacheKey);
        if (cached) {
            return { ...cached, cached: true };
        }

        // Fetch from API
        const data = await this.fetchFromApi('/weather', { q: city });
        const sanitized = this.sanitizeWeatherData(data);

        // Cache the result
        weatherCache.set(cacheKey, sanitized);

        return { ...sanitized, cached: false };
    }

    /**
     * Get current weather by coordinates
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @returns {Promise<object>} Sanitized weather data
     */
    async getWeatherByCoords(lat, lon) {
        const cacheKey = weatherCache.getCoordKey(lat, lon, 'weather');

        // Check cache first
        const cached = weatherCache.get(cacheKey);
        if (cached) {
            return { ...cached, cached: true };
        }

        // Fetch from API
        const data = await this.fetchFromApi('/weather', { lat, lon });
        const sanitized = this.sanitizeWeatherData(data);

        // Cache the result
        weatherCache.set(cacheKey, sanitized);

        return { ...sanitized, cached: false };
    }

    /**
     * Get 5-day forecast by city name
     * @param {string} city - City name
     * @returns {Promise<object>} Sanitized forecast data
     */
    async getForecastByCity(city) {
        const cacheKey = weatherCache.getCityKey(city, 'forecast');

        // Check cache first
        const cached = weatherCache.get(cacheKey);
        if (cached) {
            return { ...cached, cached: true };
        }

        // Fetch from API
        const data = await this.fetchFromApi('/forecast', { q: city });
        const sanitized = this.sanitizeForecastData(data);

        // Cache the result
        weatherCache.set(cacheKey, sanitized);

        return { ...sanitized, cached: false };
    }

    /**
     * Get 5-day forecast by coordinates
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @returns {Promise<object>} Sanitized forecast data
     */
    async getForecastByCoords(lat, lon) {
        const cacheKey = weatherCache.getCoordKey(lat, lon, 'forecast');

        // Check cache first
        const cached = weatherCache.get(cacheKey);
        if (cached) {
            return { ...cached, cached: true };
        }

        // Fetch from API
        const data = await this.fetchFromApi('/forecast', { lat, lon });
        const sanitized = this.sanitizeForecastData(data);

        // Cache the result
        weatherCache.set(cacheKey, sanitized);

        return { ...sanitized, cached: false };
    }

    /**
     * Get complete weather data (current + forecast) by city
     * @param {string} city - City name
     * @returns {Promise<object>} Combined weather data
     */
    async getCompleteWeatherByCity(city) {
        const [current, forecast] = await Promise.all([
            this.getWeatherByCity(city),
            this.getForecastByCity(city),
        ]);

        return {
            current,
            forecast,
            cached: current.cached && forecast.cached,
        };
    }

    /**
     * Get complete weather data (current + forecast) by coordinates
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     * @returns {Promise<object>} Combined weather data
     */
    async getCompleteWeatherByCoords(lat, lon) {
        const [current, forecast] = await Promise.all([
            this.getWeatherByCoords(lat, lon),
            this.getForecastByCoords(lat, lon),
        ]);

        return {
            current,
            forecast,
            cached: current.cached && forecast.cached,
        };
    }

    /**
     * Sanitize current weather API response
     * @param {object} data - Raw API response
     * @returns {object} Sanitized data
     */
    sanitizeWeatherData(data) {
        return {
            location: {
                name: data.name,
                country: data.sys?.country,
                coordinates: {
                    lat: data.coord?.lat,
                    lon: data.coord?.lon,
                },
            },
            current: {
                temp: Math.round(data.main?.temp),
                feelsLike: Math.round(data.main?.feels_like),
                tempMin: Math.round(data.main?.temp_min),
                tempMax: Math.round(data.main?.temp_max),
                humidity: data.main?.humidity,
                pressure: data.main?.pressure,
                visibility: data.visibility,
                windSpeed: data.wind?.speed,
                windDeg: data.wind?.deg,
                clouds: data.clouds?.all,
                description: data.weather?.[0]?.description,
                icon: data.weather?.[0]?.icon,
                iconUrl: `https://openweathermap.org/img/wn/${data.weather?.[0]?.icon}@4x.png`,
                sunrise: data.sys?.sunrise,
                sunset: data.sys?.sunset,
            },
            timezone: data.timezone,
            updatedAt: new Date().toISOString(),
        };
    }

    /**
     * Sanitize forecast API response
     * @param {object} data - Raw API response
     * @returns {object} Sanitized data
     */
    sanitizeForecastData(data) {
        // Group forecast by day
        const dailyMap = new Map();

        data.list?.forEach((item) => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toISOString().split('T')[0];

            if (!dailyMap.has(dayKey)) {
                dailyMap.set(dayKey, {
                    date: dayKey,
                    dayName: this.getDayName(date),
                    temps: [],
                    icons: [],
                    descriptions: [],
                    humidity: [],
                    pop: [],
                });
            }

            const day = dailyMap.get(dayKey);
            day.temps.push(item.main.temp);
            day.icons.push(item.weather[0].icon);
            day.descriptions.push(item.weather[0].description);
            day.humidity.push(item.main.humidity);
            day.pop.push(item.pop || 0);
        });

        // Convert to array and calculate daily aggregates
        const daily = Array.from(dailyMap.values()).map((day) => ({
            date: day.date,
            dayName: day.dayName,
            tempMin: Math.round(Math.min(...day.temps)),
            tempMax: Math.round(Math.max(...day.temps)),
            humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
            pop: Math.round(Math.max(...day.pop) * 100),
            description: this.getMostFrequent(day.descriptions),
            icon: this.getMostFrequent(day.icons),
            iconUrl: `https://openweathermap.org/img/wn/${this.getMostFrequent(day.icons)}@2x.png`,
        }));

        return {
            location: {
                name: data.city?.name,
                country: data.city?.country,
                coordinates: {
                    lat: data.city?.coord?.lat,
                    lon: data.city?.coord?.lon,
                },
            },
            daily: daily.slice(0, 5), // Return 5 days
            updatedAt: new Date().toISOString(),
        };
    }

    /**
     * Get day name from date
     */
    getDayName(date) {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        return days[date.getDay()];
    }

    /**
     * Get most frequent item in array
     */
    getMostFrequent(arr) {
        const counts = {};
        let maxCount = 0;
        let maxItem = arr[0];

        arr.forEach((item) => {
            counts[item] = (counts[item] || 0) + 1;
            if (counts[item] > maxCount) {
                maxCount = counts[item];
                maxItem = item;
            }
        });

        return maxItem;
    }
}

// Singleton instance
export const weatherService = new WeatherService();
export default weatherService;
