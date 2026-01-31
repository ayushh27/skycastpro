import './ErrorMessage.css';

export interface ErrorMessageProps {
    /** Error message to display */
    message: string;
    /** Optional title */
    title?: string;
    /** Type of message */
    type?: 'error' | 'warning' | 'info';
    /** Retry callback */
    onRetry?: () => void;
    /** Dismiss callback */
    onDismiss?: () => void;
    /** Compact mode */
    compact?: boolean;
    /** Inline mode */
    inline?: boolean;
    /** Custom class name */
    className?: string;
}

/**
 * ErrorMessage Component
 * 
 * Displays user-friendly error, warning, or info messages.
 * Supports retry and dismiss actions.
 */
export function ErrorMessage({
    message,
    title,
    type = 'error',
    onRetry,
    onDismiss,
    compact = false,
    inline = false,
    className = '',
}: ErrorMessageProps) {
    const classes = [
        'error-message',
        type !== 'error' && `error-message--${type}`,
        compact && 'error-message--compact',
        inline && 'error-message--inline',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    // Icon based on type
    const renderIcon = () => {
        if (type === 'warning') {
            return (
                <svg
                    className="error-message__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                </svg>
            );
        }

        if (type === 'info') {
            return (
                <svg
                    className="error-message__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4" />
                    <path d="M12 8h.01" />
                </svg>
            );
        }

        // Default: error
        return (
            <svg
                className="error-message__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="10" />
                <path d="m15 9-6 6" />
                <path d="m9 9 6 6" />
            </svg>
        );
    };

    return (
        <div className={classes} role="alert" aria-live="assertive">
            {renderIcon()}

            <div className="error-message__content">
                {title && <p className="error-message__title">{title}</p>}
                <p className="error-message__text">{message}</p>

                {(onRetry || onDismiss) && !inline && !compact && (
                    <div className="error-message__actions">
                        {onRetry && (
                            <button
                                type="button"
                                className="error-message__retry-btn"
                                onClick={onRetry}
                            >
                                <svg
                                    className="error-message__retry-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                    <path d="M16 16h5v5" />
                                </svg>
                                Try Again
                            </button>
                        )}
                    </div>
                )}
            </div>

            {onDismiss && !inline && (
                <button
                    type="button"
                    className="error-message__dismiss-btn"
                    onClick={onDismiss}
                    aria-label="Dismiss"
                >
                    <svg
                        className="error-message__dismiss-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
}

/**
 * Helper function to get user-friendly error messages
 */
export function getErrorMessage(error: string | null): string {
    if (!error) return 'An unknown error occurred';

    const errorLower = error.toLowerCase();

    if (errorLower.includes('city not found') || errorLower.includes('404')) {
        return 'City not found. Please check the spelling and try again.';
    }

    if (errorLower.includes('network') || errorLower.includes('failed to fetch')) {
        return 'Network error. Please check your internet connection and try again.';
    }

    if (errorLower.includes('401') || errorLower.includes('unauthorized')) {
        return 'API key is invalid. Please check your configuration.';
    }

    if (errorLower.includes('429') || errorLower.includes('too many')) {
        return 'Too many requests. Please wait a moment and try again.';
    }

    if (errorLower.includes('timeout')) {
        return 'Request timed out. Please try again.';
    }

    return error;
}

export default ErrorMessage;
