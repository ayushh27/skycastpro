import type { WeatherData } from '../../services/weather';
import { WeatherIcon } from '../WeatherIcon';
import './WeatherCard.css';

export interface WeatherCardProps {
    weather: WeatherData | null;
    isLoading?: boolean;
    error?: string | null;
    className?: string;
}

/**
 * Premium 3D WeatherCard Component
 * 
 * Hero card displaying current weather with neumorphic 3D styling,
 * animated weather icon, and atmospheric effects.
 */
export function WeatherCard({
    weather,
    isLoading = false,
    error,
    className = '',
}: WeatherCardProps) {
    const formatTime = (date: Date): string => {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    const cardClasses = [
        'weather-card-3d',
        isLoading && 'weather-card-3d--loading',
        error && 'weather-card-3d--error',
        !weather && !isLoading && !error && 'weather-card-3d--empty',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Loading State
    if (isLoading) {
        return (
            <div className={cardClasses}>
                <div className="weather-card-3d__skeleton">
                    <div className="skeleton weather-card-3d__skeleton-icon" />
                    <div className="weather-card-3d__skeleton-content">
                        <div className="skeleton weather-card-3d__skeleton-temp" />
                        <div className="skeleton weather-card-3d__skeleton-city" />
                        <div className="skeleton weather-card-3d__skeleton-desc" />
                    </div>
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className={cardClasses}>
                <div className="weather-card-3d__error">
                    <svg
                        className="weather-card-3d__error-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="m15 9-6 6M9 9l6 6" />
                    </svg>
                    <p className="weather-card-3d__error-text">{error}</p>
                </div>
            </div>
        );
    }

    // Empty State
    if (!weather) {
        return (
            <div className={cardClasses}>
                <div className="weather-card-3d__empty">
                    <div className="weather-card-3d__empty-icon-wrapper">
                        <svg
                            className="weather-card-3d__empty-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                        </svg>
                    </div>
                    <h3 className="weather-card-3d__empty-title">Welcome to SkyCast</h3>
                    <p className="weather-card-3d__empty-text">
                        Search for a city or use your location to get the weather
                    </p>
                </div>
            </div>
        );
    }

    // Main Weather Display
    return (
        <div className={cardClasses}>
            {/* Ambient glow effect */}
            <div className="weather-card-3d__glow" />

            {/* Content */}
            <div className="weather-card-3d__content">
                {/* Updated Tip */}
                <div className="weather-card-3d__update-badge">
                    Updated {formatTime(weather.current.updatedAt)}
                </div>

                {/* Left: Icon */}
                <div className="weather-card-3d__icon-section">
                    <WeatherIcon
                        iconCode={weather.current.icon}
                        size="xl"
                        alt={weather.current.description}
                        animated
                    />
                </div>

                {/* Right: Weather Info */}
                <div className="weather-card-3d__info-section">
                    {/* Temperature */}
                    <div className="weather-card-3d__temp-wrapper">
                        <span className="weather-card-3d__temp">
                            {weather.current.temp}
                        </span>
                        <span className="weather-card-3d__temp-unit">°C</span>
                    </div>

                    {/* Location */}
                    <div className="weather-card-3d__location">
                        <h2 className="weather-card-3d__city">{weather.location.name}</h2>
                        <span className="weather-card-3d__country">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {weather.location.country}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="weather-card-3d__description">
                        {weather.current.description}
                    </p>

                    {/* Feels Like & High/Low */}
                    <div className="weather-card-3d__meta">
                        <div className="weather-card-3d__meta-item">
                            <span className="weather-card-3d__meta-label">Feels like</span>
                            <span className="weather-card-3d__meta-value">{weather.current.feelsLike}°</span>
                        </div>
                        <div className="weather-card-3d__meta-divider" />
                        <div className="weather-card-3d__meta-item">
                            <span className="weather-card-3d__meta-label">High / Low</span>
                            <span className="weather-card-3d__meta-value">{weather.current.tempMax}° / {weather.current.tempMin}°</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom: Sun Times */}
            <div className="weather-card-3d__sun-times">
                <div className="weather-card-3d__sun-time">
                    <div className="weather-card-3d__sun-icon-box weather-card-3d__sun-icon-box--rise">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2v8M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0" />
                        </svg>
                    </div>
                    <div>
                        <span className="weather-card-3d__sun-label">Sunrise</span>
                        <span className="weather-card-3d__sun-value">{formatTime(weather.current.sunrise)}</span>
                    </div>
                </div>
                <div className="weather-card-3d__sun-time">
                    <div className="weather-card-3d__sun-icon-box weather-card-3d__sun-icon-box--set">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 10V2M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M16 6l-4 4-4-4M16 18a4 4 0 0 0-8 0" />
                        </svg>
                    </div>
                    <div>
                        <span className="weather-card-3d__sun-label">Sunset</span>
                        <span className="weather-card-3d__sun-value">{formatTime(weather.current.sunset)}</span>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default WeatherCard;
