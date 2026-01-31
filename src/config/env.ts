/**
 * Environment configuration for SkyCast Pro
 * All environment variables are accessed through this module
 * to ensure type safety and centralized configuration
 */

interface EnvConfig {
    // API Configuration
    weatherApiKey: string;
    weatherApiBaseUrl: string;
    geocodingApiBaseUrl: string;

    // App Configuration
    appName: string;
    appVersion: string;

    // Feature Flags
    enableHourlyForecast: boolean;
    enableAirQuality: boolean;

    // Environment
    isDevelopment: boolean;
    isProduction: boolean;
}

const getEnvVar = (key: string, defaultValue: string = ''): string => {
    return import.meta.env[key] ?? defaultValue;
};

const getEnvBool = (key: string, defaultValue: boolean = false): boolean => {
    const value = import.meta.env[key];
    if (value === undefined) return defaultValue;
    return value === 'true' || value === '1';
};

export const env: EnvConfig = {
    // API Configuration
    weatherApiKey: getEnvVar('VITE_WEATHER_API_KEY'),
    weatherApiBaseUrl: getEnvVar('VITE_WEATHER_API_BASE_URL', 'https://api.openweathermap.org/data/2.5'),
    geocodingApiBaseUrl: getEnvVar('VITE_GEOCODING_API_BASE_URL', 'https://api.openweathermap.org/geo/1.0'),

    // App Configuration
    appName: getEnvVar('VITE_APP_NAME', 'SkyCast Pro'),
    appVersion: getEnvVar('VITE_APP_VERSION', '1.0.0'),

    // Feature Flags
    enableHourlyForecast: getEnvBool('VITE_ENABLE_HOURLY_FORECAST', true),
    enableAirQuality: getEnvBool('VITE_ENABLE_AIR_QUALITY', true),

    // Environment
    isDevelopment: import.meta.env.DEV,
    isProduction: import.meta.env.PROD,
};

// Validate required environment variables
export const validateEnv = (): void => {
    const missing: string[] = [];

    if (!env.weatherApiKey || env.weatherApiKey === 'your_api_key_here') {
        missing.push('VITE_WEATHER_API_KEY');
    }

    if (missing.length > 0 && env.isProduction) {
        console.error(`Missing required environment variables: ${missing.join(', ')}`);
    }
};

export default env;
