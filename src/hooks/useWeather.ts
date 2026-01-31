import { useState, useCallback } from 'react';
import { weatherService, type WeatherData, type DailyForecast, type HourlyForecast } from '../services/weather';

interface UseWeatherState {
    weather: WeatherData | null;
    forecast: DailyForecast[] | null;
    hourly: HourlyForecast[] | null;
    isLoading: boolean;
    error: string | null;
    lastSearchedCity: string | null;
}

interface UseWeatherReturn extends UseWeatherState {
    searchCity: (city: string) => Promise<void>;
    searchByLocation: (lat: number, lon: number) => Promise<void>;
    fetchByLocation: () => Promise<void>;
    clearError: () => void;
    reset: () => void;
}

const initialState: UseWeatherState = {
    weather: null,
    forecast: null,
    hourly: null,
    isLoading: false,
    error: null,
    lastSearchedCity: null,
};

/**
 * Custom hook for fetching and managing weather data
 * 
 * @example
 * ```tsx
 * const { weather, forecast, hourly, isLoading, error, searchCity } = useWeather();
 * 
 * const handleSearch = (city: string) => {
 *   searchCity(city);
 * };
 * ```
 */
export function useWeather(): UseWeatherReturn {
    const [state, setState] = useState<UseWeatherState>(initialState);

    const searchCity = useCallback(async (city: string) => {
        if (!city.trim()) {
            setState(prev => ({ ...prev, error: 'Please enter a city name' }));
            return;
        }

        setState(prev => ({
            ...prev,
            isLoading: true,
            error: null,
        }));

        try {
            const result = await weatherService.getWeatherData(city);

            if (result.error) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: result.error,
                    weather: null,
                    forecast: null,
                    hourly: null,
                }));
            } else {
                setState({
                    weather: result.weather,
                    forecast: result.forecast,
                    hourly: result.hourly,
                    isLoading: false,
                    error: null,
                    lastSearchedCity: city,
                });
            }
        } catch (err) {
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: err instanceof Error ? err.message : 'An unexpected error occurred',
            }));
        }
    }, []);

    const searchByLocation = useCallback(async (lat: number, lon: number) => {
        setState(prev => ({
            ...prev,
            isLoading: true,
            error: null,
        }));

        try {
            const result = await weatherService.getWeatherDataByCoords(lat, lon);

            if (result.error) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: result.error,
                    weather: null,
                    forecast: null,
                    hourly: null,
                }));
            } else {
                setState({
                    weather: result.weather,
                    forecast: result.forecast,
                    hourly: result.hourly,
                    isLoading: false,
                    error: null,
                    lastSearchedCity: result.weather?.location.name || null,
                });
            }
        } catch (err) {
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: err instanceof Error ? err.message : 'An unexpected error occurred',
            }));
        }
    }, []);

    const clearError = useCallback(() => {
        setState(prev => ({ ...prev, error: null }));
    }, []);

    const reset = useCallback(() => {
        setState(initialState);
    }, []);

    const fetchByLocation = useCallback(async () => {
        if (!navigator.geolocation) {
            setState(prev => ({
                ...prev,
                error: 'Geolocation is not supported by your browser',
            }));
            return;
        }

        setState(prev => ({
            ...prev,
            isLoading: true,
            error: null,
        }));

        try {
            const position = await new Promise<GeolocationPosition>((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000, // 5 minutes
                });
            });

            await searchByLocation(position.coords.latitude, position.coords.longitude);
        } catch (err) {
            let errorMessage = 'Failed to get your location';

            if (err instanceof GeolocationPositionError) {
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        errorMessage = 'Location permission denied. Please enable location access.';
                        break;
                    case err.POSITION_UNAVAILABLE:
                        errorMessage = 'Location unavailable. Please try again.';
                        break;
                    case err.TIMEOUT:
                        errorMessage = 'Location request timed out. Please try again.';
                        break;
                }
            }

            setState(prev => ({
                ...prev,
                isLoading: false,
                error: errorMessage,
            }));
        }
    }, [searchByLocation]);

    return {
        ...state,
        searchCity,
        searchByLocation,
        fetchByLocation,
        clearError,
        reset,
    };
}

export default useWeather;
