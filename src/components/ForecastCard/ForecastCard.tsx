import './ForecastCard.css';

export interface DayForecast {
    date: Date;
    dayName: string;
    tempMin: number;
    tempMax: number;
    icon: string;
    description: string;
    pop?: number;
}


export interface ForecastCardProps {
    forecast: DayForecast;
    isToday?: boolean;
    delay?: number;
    className?: string;
}

/**
 * Premium 3D ForecastCard Component
 * 
 * Compact daily forecast card with neumorphic styling.
 */
export function ForecastCard({
    forecast,
    isToday = false,
    delay = 0,
    className = '',
}: ForecastCardProps) {
    const iconUrl = `https://openweathermap.org/img/wn/${forecast.icon}@2x.png`;

    const classes = [
        'forecast-card-3d',
        isToday && 'forecast-card-3d--today',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div
            className={classes}
            style={{ animationDelay: `${delay}ms` }}
        >
            <span className="forecast-card-3d__day">
                {isToday ? 'Today' : forecast.dayName}
            </span>

            <div className="forecast-card-3d__icon-wrapper">
                <img
                    src={iconUrl}
                    alt={forecast.description}
                    className="forecast-card-3d__icon"
                    loading="lazy"
                />
            </div>

            <div className="forecast-card-3d__temps">
                <span className="forecast-card-3d__temp-high">{forecast.tempMax}°</span>
                <span className="forecast-card-3d__temp-low">{forecast.tempMin}°</span>
            </div>

            {forecast.pop !== undefined && forecast.pop > 0 && (
                <span className="forecast-card-3d__pop">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                    </svg>
                    {forecast.pop}%
                </span>
            )}

            <div className="forecast-card-3d__shine" />
        </div>
    );
}

/**
 * Skeleton loader for ForecastCard
 */
export function ForecastCardSkeleton({ delay = 0 }: { delay?: number }) {
    return (
        <div
            className="forecast-card-3d forecast-card-3d--skeleton"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="skeleton" style={{ width: 40, height: 14 }} />
            <div className="skeleton" style={{ width: 48, height: 48, borderRadius: '50%' }} />
            <div className="skeleton" style={{ width: 50, height: 24 }} />
        </div>
    );
}

export default ForecastCard;
