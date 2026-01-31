/**
 * API Service Base
 * Handles all HTTP requests with proper error handling and type safety
 */

import { env } from '../config/env';

export interface ApiError {
    message: string;
    status: number;
    code?: string;
}

export interface ApiResponse<T> {
    data: T | null;
    error: ApiError | null;
    success: boolean;
}

class ApiService {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return {
                data: null,
                error: {
                    message: errorData.message || `HTTP Error: ${response.status}`,
                    status: response.status,
                    code: errorData.cod?.toString(),
                },
                success: false,
            };
        }

        const data = await response.json();
        return {
            data,
            error: null,
            success: true,
        };
    }

    async get<T>(endpoint: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
        try {
            // Build URL string directly to avoid URL parsing issues
            const queryParams = new URLSearchParams();

            if (params) {
                Object.entries(params).forEach(([key, value]) => {
                    queryParams.append(key, value);
                });
            }

            // Always append API key for weather requests
            if (env.weatherApiKey && env.weatherApiKey !== 'your_api_key_here') {
                queryParams.append('appid', env.weatherApiKey);
            }

            const url = `${this.baseUrl}${endpoint}?${queryParams.toString()}`;

            // Debug logging (remove in production)
            console.log('🌐 API Request:', url);

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });

            console.log('📡 API Response Status:', response.status);

            return this.handleResponse<T>(response);
        } catch (error) {
            console.error('❌ API Error:', error);
            return {
                data: null,
                error: {
                    message: error instanceof Error ? error.message : 'Network error occurred',
                    status: 0,
                    code: 'NETWORK_ERROR',
                },
                success: false,
            };
        }
    }
}

// Export pre-configured API instances
export const weatherApi = new ApiService(env.weatherApiBaseUrl);
export const geocodingApi = new ApiService(env.geocodingApiBaseUrl);

export default ApiService;
