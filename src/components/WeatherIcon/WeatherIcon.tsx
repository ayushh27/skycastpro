import './WeatherIcon.css';

export interface WeatherIconProps {
    /** Weather condition icon code from API */
    iconCode: string;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Alt text for accessibility */
    alt?: string;
    /** Whether to animate the icon */
    animated?: boolean;
    /** Custom class name */
    className?: string;
}

/**
 * Animated Weather Icon Component
 * 
 * Displays weather icons with condition-specific animations:
 * - Sun: gentle rotation with warm glow
 * - Clouds: slow horizontal drift
 * - Rain: subtle falling motion
 * - Thunderstorm: lightning flash effect
 * - Snow: gentle swaying descent
 * - Mist: expanding haze effect
 */
export function WeatherIcon({
    iconCode,
    size = 'md',
    alt = 'Weather condition',
    animated = true,
    className = '',
}: WeatherIconProps) {
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    const classes = [
        'weather-icon-3d',
        `weather-icon-3d--${size}`,
        animated && 'weather-icon-3d--animated',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Extract base icon code for condition-specific animations
    // OpenWeatherMap icons: 01d, 02n, etc.
    const conditionCode = iconCode.slice(0, 2) + iconCode.slice(2, 3);

    return (
        <div
            className={classes}
            data-condition={conditionCode}
        >
            <div className="weather-icon-3d__glow" />
            <img
                src={iconUrl}
                alt={alt}
                className="weather-icon-3d__img"
                loading="eager"
            />
        </div>
    );
}

export default WeatherIcon;

