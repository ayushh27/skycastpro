/**
 * Weather Service
 * Handles all weather-related API calls to OpenWeatherMap
 */

import { weatherApi, geocodingApi } from './api';
import type { ApiResponse } from './api';

// ============================================
// Type Definitions
// ============================================

export interface GeoLocation {
    name: string;
    local_names?: Record<string, string>;
    lat: number;
    lon: number;
    country: string;
    state?: string;
}

export interface WeatherCondition {
    id: number;
    main: string;
    description: string;
    icon: string;
}

export interface CurrentWeather {
    coord: {
        lon: number;
        lat: number;
    };
    weather: WeatherCondition[];
    base: string;
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        pressure: number;
        humidity: number;
        sea_level?: number;
        grnd_level?: number;
    };
    visibility: number;
    wind: {
        speed: number;
        deg: number;
        gust?: number;
    };
    clouds: {
        all: number;
    };
    rain?: {
        '1h'?: number;
        '3h'?: number;
    };
    snow?: {
        '1h'?: number;
        '3h'?: number;
    };
    dt: number;
    sys: {
        type?: number;
        id?: number;
        country: string;
        sunrise: number;
        sunset: number;
    };
    timezone: number;
    id: number;
    name: string;
    cod: number;
}

export interface ForecastItem {
    dt: number;
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        pressure: number;
        humidity: number;
    };
    weather: WeatherCondition[];
    clouds: {
        all: number;
    };
    wind: {
        speed: number;
        deg: number;
        gust?: number;
    };
    visibility: number;
    pop: number; // Probability of precipitation
    rain?: {
        '3h'?: number;
    };
    snow?: {
        '3h'?: number;
    };
    sys: {
        pod: string; // Part of day ('d' or 'n')
    };
    dt_txt: string;
}

export interface ForecastResponse {
    cod: string;
    message: number;
    cnt: number;
    list: ForecastItem[];
    city: {
        id: number;
        name: string;
        coord: {
            lat: number;
            lon: number;
        };
        country: string;
        population: number;
        timezone: number;
        sunrise: number;
        sunset: number;
    };
}

export interface AirPollutionResponse {
    coord: {
        lat: number;
        lon: number;
    };
    list: {
        main: {
            aqi: number; // Air Quality Index (1-5)
        };
        components: {
            co: number;
            no: number;
            no2: number;
            o3: number;
            so2: number;
            pm2_5: number;
            pm10: number;
            nh3: number;
        };
        dt: number;
    }[];
}

export interface WeatherAlert {
    sender_name: string;
    event: string;
    start: number;
    end: number;
    description: string;
    tags: string[];
}

export interface OneCallResponse {
    lat: number;
    lon: number;
    timezone: string;
    timezone_offset: number;
    current: any;
    hourly: any[];
    daily: any[];
    alerts?: WeatherAlert[];
}

// Processed/simplified types for UI
export interface AqiData {
    value: number;
    status: string;
    description: string;
    color: string;
}

export interface WeatherData {
    location: {
        name: string;
        country: string;
        lat: number;
        lon: number;
    };
    current: {
        temp: number;
        feelsLike: number;
        tempMin: number;
        tempMax: number;
        humidity: number;
        pressure: number;
        visibility: number;
        windSpeed: number;
        windDeg: number;
        clouds: number;
        description: string;
        icon: string;
        iconUrl: string;
        sunrise: Date;
        sunset: Date;
        updatedAt: Date;
    };
    aqi: AqiData | null;
    alerts: WeatherAlert[] | null;
}


export interface DailyForecast {
    date: Date;
    dayName: string;
    temp: number;
    tempMin: number;
    tempMax: number;
    humidity: number;
    description: string;
    icon: string;
    iconUrl: string;
    pop: number; // Probability of precipitation (%)
}

export interface HourlyForecast {
    time: Date;
    hour: string;
    temp: number;
    feelsLike: number;
    description: string;
    icon: string;
    pop: number; // Probability of precipitation (%)
    humidity: number;
    windSpeed: number;
    isNow: boolean;
}

// ============================================
// Helper Functions
// ============================================

const getIconUrl = (iconCode: string, size: '2x' | '4x' = '2x'): string => {
    return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

const getDayName = (date: Date): string => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[date.getDay()];
};

// ============================================
// Weather Service
// ============================================

class WeatherService {
    /**
     * Search for locations by city name
     */
    async searchLocations(query: string, limit: number = 5): Promise<ApiResponse<GeoLocation[]>> {
        return geocodingApi.get<GeoLocation[]>('/direct', {
            q: query,
            limit: limit.toString(),
        });
    }

    /**
     * Get current weather by city name
     */
    async getCurrentWeatherByCity(city: string): Promise<ApiResponse<CurrentWeather>> {
        return weatherApi.get<CurrentWeather>('/weather', {
            q: city,
            units: 'metric', // Use Celsius
        });
    }

    /**
     * Get current weather by coordinates
     */
    async getCurrentWeatherByCoords(lat: number, lon: number): Promise<ApiResponse<CurrentWeather>> {
        return weatherApi.get<CurrentWeather>('/weather', {
            lat: lat.toString(),
            lon: lon.toString(),
            units: 'metric',
        });
    }

    /**
     * Get 5-day forecast by city name
     */
    async getForecastByCity(city: string): Promise<ApiResponse<ForecastResponse>> {
        return weatherApi.get<ForecastResponse>('/forecast', {
            q: city,
            units: 'metric',
        });
    }

    /**
     * Get 5-day forecast by coordinates
     */
    async getForecastByCoords(lat: number, lon: number): Promise<ApiResponse<ForecastResponse>> {
        return weatherApi.get<ForecastResponse>('/forecast', {
            lat: lat.toString(),
            lon: lon.toString(),
            units: 'metric',
        });
    }

    /**
     * Get air pollution data
     */
    async getAirPollution(lat: number, lon: number): Promise<ApiResponse<AirPollutionResponse>> {
        return weatherApi.get<AirPollutionResponse>('/air_pollution', {
            lat: lat.toString(),
            lon: lon.toString(),
        });
    }

    /**
     * Get weather alerts via One Call API
     * Note: This assumes One Call API 3.0 access
     */
    async getWeatherAlerts(lat: number, lon: number): Promise<ApiResponse<OneCallResponse>> {
        return weatherApi.get<OneCallResponse>('/onecall', {
            lat: lat.toString(),
            lon: lon.toString(),
            exclude: 'current,minutely,hourly,daily',
            units: 'metric',
        });
    }

    /**
     * Map AQI value to label and color
     */
    private processAqi(aqi: number): AqiData {
        const levels: Record<number, { status: string; description: string; color: string }> = {
            1: { status: 'Good', description: 'Air quality is satisfactory.', color: '#10b981' },
            2: { status: 'Fair', description: 'Air quality is acceptable.', color: '#84cc16' },
            3: { status: 'Moderate', description: 'Members of sensitive groups may experience health effects.', color: '#f59e0b' },
            4: { status: 'Poor', description: 'Everyone may begin to experience health effects.', color: '#ef4444' },
            5: { status: 'Very Poor', description: 'Health warnings of emergency conditions.', color: '#7f1d1d' },
        };

        const result = levels[aqi] || levels[1];
        return {
            value: aqi,
            ...result
        };
    }

    /**
     * Get complete weather data (current + forecast + aqi + alerts) by city
     * Returns processed/simplified data for UI consumption
     */
    async getWeatherData(city: string): Promise<{
        weather: WeatherData | null;
        forecast: DailyForecast[] | null;
        hourly: HourlyForecast[] | null;
        error: string | null;
    }> {
        // Fetch current weather
        const currentResult = await this.getCurrentWeatherByCity(city);

        if (!currentResult.success || !currentResult.data) {
            return {
                weather: null,
                forecast: null,
                hourly: null,
                error: currentResult.error?.message || 'Failed to fetch weather data',
            };
        }

        const current = currentResult.data;
        const { lat, lon } = current.coord;

        // Fetch remaining data in parallel
        const [forecastResult, aqiResult, alertsResult] = await Promise.all([
            this.getForecastByCity(city),
            this.getAirPollution(lat, lon),
            this.getWeatherAlerts(lat, lon).catch(() => ({ success: false, data: null }))
        ]);

        // Process AQI
        let aqiData: AqiData | null = null;
        if (aqiResult.success && aqiResult.data && aqiResult.data.list[0]) {
            aqiData = this.processAqi(aqiResult.data.list[0].main.aqi);
        }

        // Process Alerts
        let alerts: WeatherAlert[] | null = null;
        if (alertsResult.success && alertsResult.data && alertsResult.data.alerts) {
            alerts = alertsResult.data.alerts;
        }

        // Process current weather
        const weatherData: WeatherData = {
            location: {
                name: current.name,
                country: current.sys.country,
                lat: current.coord.lat,
                lon: current.coord.lon,
            },
            current: {
                temp: Math.round(current.main.temp),
                feelsLike: Math.round(current.main.feels_like),
                tempMin: Math.round(current.main.temp_min),
                tempMax: Math.round(current.main.temp_max),
                humidity: current.main.humidity,
                pressure: current.main.pressure,
                visibility: current.visibility,
                windSpeed: current.wind.speed,
                windDeg: current.wind.deg,
                clouds: current.clouds.all,
                description: current.weather[0]?.description || '',
                icon: current.weather[0]?.icon || '01d',
                iconUrl: getIconUrl(current.weather[0]?.icon || '01d', '4x'),
                sunrise: new Date(current.sys.sunrise * 1000),
                sunset: new Date(current.sys.sunset * 1000),
                updatedAt: new Date(current.dt * 1000),
            },
            aqi: aqiData,
            alerts: alerts,
        };

        // Process forecast - group by day and get daily summary
        let dailyForecast: DailyForecast[] | null = null;
        let hourlyForecast: HourlyForecast[] | null = null;

        if (forecastResult.success && forecastResult.data) {
            const forecastData = forecastResult.data;
            const dailyMap = new Map<string, ForecastItem[]>();

            // Group forecast items by date
            forecastData.list.forEach(item => {
                const date = new Date(item.dt * 1000);
                const dateKey = date.toISOString().split('T')[0];

                if (!dailyMap.has(dateKey)) {
                    dailyMap.set(dateKey, []);
                }
                dailyMap.get(dateKey)!.push(item);
            });

            // Convert to daily summaries (skip today, get next 5 days)
            dailyForecast = Array.from(dailyMap.entries())
                .slice(1, 6) // Skip today, get 5 days
                .map(([dateStr, items]) => {
                    const date = new Date(dateStr);
                    const temps = items.map(i => i.main.temp);
                    const midday = items.find(i => i.dt_txt.includes('12:00')) || items[Math.floor(items.length / 2)];

                    return {
                        date,
                        dayName: getDayName(date),
                        temp: Math.round(midday.main.temp),
                        tempMin: Math.round(Math.min(...temps)),
                        tempMax: Math.round(Math.max(...temps)),
                        humidity: midday.main.humidity,
                        description: midday.weather[0]?.description || '',
                        icon: midday.weather[0]?.icon || '01d',
                        iconUrl: getIconUrl(midday.weather[0]?.icon || '01d'),
                        pop: Math.round(Math.max(...items.map(i => i.pop)) * 100),
                    };
                });

            // Process hourly forecast (next 24 hours = 8 x 3-hour intervals)
            const now = new Date();
            hourlyForecast = forecastData.list.slice(0, 8).map((item, index) => {
                const time = new Date(item.dt * 1000);
                return {
                    time,
                    hour: time.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
                    temp: Math.round(item.main.temp),
                    feelsLike: Math.round(item.main.feels_like),
                    description: item.weather[0]?.description || '',
                    icon: item.weather[0]?.icon || '01d',
                    pop: Math.round(item.pop * 100),
                    humidity: item.main.humidity,
                    windSpeed: item.wind.speed,
                    isNow: index === 0 && (time.getTime() - now.getTime()) < 3 * 60 * 60 * 1000,
                };
            });
        }

        return {
            weather: weatherData,
            forecast: dailyForecast,
            hourly: hourlyForecast,
            error: null,
        };
    }


    /**
     * Get weather data by coordinates
     */
    async getWeatherDataByCoords(lat: number, lon: number): Promise<{
        weather: WeatherData | null;
        forecast: DailyForecast[] | null;
        hourly: HourlyForecast[] | null;
        error: string | null;
    }> {
        const currentResult = await this.getCurrentWeatherByCoords(lat, lon);

        if (!currentResult.success || !currentResult.data) {
            return {
                weather: null,
                forecast: null,
                hourly: null,
                error: currentResult.error?.message || 'Failed to fetch weather data',
            };
        }

        // Use the city name from the result to fetch the rest
        return this.getWeatherData(currentResult.data.name);
    }

}

// Export singleton instance
export const weatherService = new WeatherService();
export default weatherService;
