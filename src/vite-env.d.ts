/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_WEATHER_API_KEY: string;
    readonly VITE_WEATHER_API_BASE_URL: string;
    readonly VITE_GEOCODING_API_BASE_URL: string;
    readonly VITE_APP_NAME: string;
    readonly VITE_APP_VERSION: string;
    readonly VITE_ENABLE_HOURLY_FORECAST: string;
    readonly VITE_ENABLE_AIR_QUALITY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
