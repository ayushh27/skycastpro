import { useRef, useCallback } from 'react';
import { ForecastCard, ForecastCardSkeleton } from '../ForecastCard';
import type { DailyForecast } from '../../services/weather';
import './Forecast.css';

export interface ForecastProps {
    /** Array of daily forecast data */
    forecast: DailyForecast[] | null;
    /** Loading state */
    isLoading?: boolean;
    /** Error message */
    error?: string | null;
}

/**
 * Premium 3D Forecast Component
 * 
 * Displays a 5-day weather forecast with horizontal scrolling.
 */
export function Forecast({
    forecast,
    isLoading = false,
    error,
}: ForecastProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScroll = useCallback((direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 120;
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

    // Loading state
    if (isLoading) {
        return (
            <div className="forecast-3d">
                <div className="forecast-3d__scroll" ref={scrollRef}>
                    {Array.from({ length: 5 }).map((_, index) => (
                        <ForecastCardSkeleton key={index} delay={index * 100} />
                    ))}
                </div>
            </div>
        );
    }

    // Error or empty state
    if (error || !forecast || forecast.length === 0) {
        return (
            <div className="forecast-3d forecast-3d--empty">
                <div className="forecast-3d__empty">
                    <svg
                        className="forecast-3d__empty-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    <p className="forecast-3d__empty-text">
                        {error || 'Search for a city to see the 5-day forecast'}
                    </p>
                </div>
            </div>
        );
    }

    // Check if first day is today
    const isToday = (date: Date) => {
        const today = new Date().toISOString().split('T')[0];
        const dateStr = date.toISOString().split('T')[0];
        return dateStr === today;
    };


    return (
        <div className="forecast-3d">
            {/* Scroll buttons */}
            <button
                className="forecast-3d__nav forecast-3d__nav--left"
                onClick={() => handleScroll('left')}
                aria-label="Scroll left"
                type="button"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m15 18-6-6 6-6" />
                </svg>
            </button>

            <button
                className="forecast-3d__nav forecast-3d__nav--right"
                onClick={() => handleScroll('right')}
                aria-label="Scroll right"
                type="button"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </button>

            {/* Forecast cards */}
            <div className="forecast-3d__scroll" ref={scrollRef}>
                {forecast.map((day, index) => (
                    <ForecastCard
                        key={`${day.dayName}-${index}`}
                        forecast={{
                            date: day.date,
                            dayName: day.dayName,
                            tempMin: day.tempMin,
                            tempMax: day.tempMax,
                            icon: day.icon,
                            description: day.description,
                            pop: day.pop,
                        }}
                        isToday={index === 0 && isToday(day.date)}
                        delay={index * 75}
                    />
                ))}
            </div>
        </div>
    );
}

export default Forecast;
