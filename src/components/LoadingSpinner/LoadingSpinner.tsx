import './LoadingSpinner.css';

export interface LoadingSpinnerProps {
    /** Size of the spinner */
    size?: 'sm' | 'md' | 'lg';
    /** Text to display below spinner */
    text?: string;
    /** Show fullscreen overlay */
    fullscreen?: boolean;
    /** Inline layout (spinner + text horizontal) */
    inline?: boolean;
    /** Custom class name */
    className?: string;
}

/**
 * LoadingSpinner Component
 * 
 * Displays a loading spinner with optional text.
 * Can be used inline or as a fullscreen overlay.
 */
export function LoadingSpinner({
    size = 'md',
    text,
    fullscreen = false,
    inline = false,
    className = '',
}: LoadingSpinnerProps) {
    const classes = [
        'loading-spinner',
        `loading-spinner--${size}`,
        fullscreen && 'loading-spinner--fullscreen',
        inline && 'loading-spinner--inline',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classes} role="status" aria-live="polite">
            <div className="loading-spinner__spinner" aria-hidden="true" />
            {text && <p className="loading-spinner__text">{text}</p>}
            <span className="sr-only">Loading...</span>
        </div>
    );
}

/**
 * LoadingDots Component
 * 
 * Alternative loading indicator with animated dots.
 */
export function LoadingDots() {
    return (
        <div className="loading-dots" role="status" aria-live="polite">
            <div className="loading-dots__dot" />
            <div className="loading-dots__dot" />
            <div className="loading-dots__dot" />
            <span className="sr-only">Loading...</span>
        </div>
    );
}

export default LoadingSpinner;
