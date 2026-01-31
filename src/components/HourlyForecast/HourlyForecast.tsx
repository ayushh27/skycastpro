import { useRef, useCallback } from 'react';
import type { HourlyForecast as HourlyForecastType } from '../../services/weather';
import './HourlyForecast.css';

export interface HourlyForecastProps {
    hourly: HourlyForecastType[] | null;
    isLoading?: boolean;
    error?: string | null;
}

/**
 * HourlyForecast Component
 * 
 * Displays a horizontally scrollable timeline of hourly weather
 * for the next 24 hours with glassmorphism styling.
 */
export function HourlyForecast({
    hourly,
    isLoading = false,
    error,
}: HourlyForecastProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = useCallback((direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 200;
            const currentScroll = scrollRef.current.scrollLeft;
            const newScroll = direction === 'left'
                ? currentScroll - scrollAmount
                : currentScroll + scrollAmount;

            scrollRef.current.scrollTo({
                left: newScroll,
                behavior: 'smooth',
            });
        }
    }, []);

    // Loading State
    if (isLoading) {
        return (
            <div className="hourly-forecast">
                <div className="hourly-forecast__scroll">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div key={index} className="hourly-card hourly-card--skeleton">
                            <div className="skeleton hourly-card__skeleton-time" />
                            <div className="skeleton hourly-card__skeleton-icon" />
                            <div className="skeleton hourly-card__skeleton-temp" />
                            <div className="skeleton hourly-card__skeleton-pop" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="hourly-forecast hourly-forecast--error">
                <p className="hourly-forecast__error-text">{error}</p>
            </div>
        );
    }

    // Empty State
    if (!hourly || hourly.length === 0) {
        return (
            <div className="hourly-forecast hourly-forecast--empty">
                <p className="hourly-forecast__empty-text">
                    No hourly data available
                </p>
            </div>
        );
    }

    return (
        <div className="hourly-forecast">
            {/* Left Scroll Button */}
            <button
                className="hourly-forecast__nav hourly-forecast__nav--left"
                onClick={() => handleScroll('left')}
                aria-label="Scroll left"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>

            {/* Scrollable Timeline */}
            <div className="hourly-forecast__scroll" ref={scrollRef}>
                {hourly.map((hour, index) => {
                    const iconUrl = `https://openweathermap.org/img/wn/${hour.icon}@2x.png`;

                    return (
                        <div
                            key={hour.time.toISOString()}
                            className={`hourly-card ${hour.isNow ? 'hourly-card--now' : ''}`}
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {/* Time Label */}
                            <span className="hourly-card__time">
                                {hour.isNow ? 'Now' : hour.hour}
                            </span>

                            {/* Weather Icon */}
                            <div className="hourly-card__icon-wrapper">
                                <img
                                    src={iconUrl}
                                    alt={hour.description}
                                    className="hourly-card__icon"
                                    loading="lazy"
                                />
                            </div>

                            {/* Temperature */}
                            <span className="hourly-card__temp">{hour.temp}°</span>

                            {/* Precipitation Probability */}
                            {hour.pop > 0 && (
                                <span className="hourly-card__pop">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="hourly-card__pop-icon">
                                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                                    </svg>
                                    {hour.pop}%
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Right Scroll Button */}
            <button
                className="hourly-forecast__nav hourly-forecast__nav--right"
                onClick={() => handleScroll('right')}
                aria-label="Scroll right"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </button>
        </div>
    );
}

export default HourlyForecast;
