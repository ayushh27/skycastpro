import { useState, type ReactNode } from 'react';
import './MetricCard.css';

export interface MetricCardProps {
    /** Icon to display */
    icon: ReactNode;
    /** Metric value */
    value: string | number;
    /** Metric label */
    label: string;
    /** Optional unit */
    unit?: string;
    /** Descriptive status (e.g., "Good", "Moderate") */
    status?: string;
    /** Color for status text */
    statusColor?: string;
    /** Information content for the back of the card */
    infoContent?: ReactNode;
    /** Show a progress bar indicator */
    showProgress?: boolean;
    /** Progress value (0-100) */
    progressValue?: number;
    /** Accent color for icon */
    accent?: 'primary' | 'warm' | 'info' | 'success';
    /** Animation delay for staggered entry */
    delay?: number;
    /** Custom class name */
    className?: string;
}

/**
 * MetricCard Component
 * 
 * Displays a single metric with 3D neumorphic styling and flip animation.
 * Features front and back faces for high-density information.
 */
export function MetricCard({
    icon,
    value,
    label,
    unit,
    status,
    statusColor,
    infoContent,
    showProgress = false,
    progressValue = 0,
    accent = 'primary',
    delay = 0,
    className = '',
}: MetricCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    const classes = [
        'metric-card-3d',
        `metric-card-3d--${accent}`,
        isFlipped ? 'metric-card-3d--flipped' : '',
        infoContent ? 'metric-card-3d--flip-enabled' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const handleFlip = (e: React.MouseEvent) => {
        if (infoContent) {
            e.stopPropagation();
            setIsFlipped(!isFlipped);
        }
    };

    return (
        <div
            className={classes}
            style={{ animationDelay: `${delay}ms` }}
            onClick={handleFlip}
        >
            <div className="metric-card-3d__inner">
                {/* Front Face */}
                <div className="metric-card-3d__front">
                    <div className="metric-card-3d__icon-container">
                        <div className="metric-card-3d__icon-wrapper">
                            <div className="metric-card-3d__icon">{icon}</div>
                        </div>
                    </div>

                    <div className="metric-card-3d__content">
                        <div className="metric-card-3d__main-info">
                            <span className="metric-card-3d__value">
                                {value}
                                {unit && <span className="metric-card-3d__unit">{unit}</span>}
                            </span>
                            <span className="metric-card-3d__label">
                                {label}
                                {status && (
                                    <span
                                        className="metric-card-3d__status"
                                        style={{ color: statusColor }}
                                    >
                                        • {status}
                                    </span>
                                )}
                            </span>
                        </div>

                        {showProgress && (
                            <div className="metric-card-3d__progress-box">
                                <div className="metric-card-3d__progress-bg">
                                    <div
                                        className="metric-card-3d__progress-fill"
                                        style={{
                                            width: `${Math.min(100, progressValue)}%`,
                                            backgroundColor: statusColor || 'var(--accent-primary)'
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {infoContent && (
                        <div className="metric-card-3d__flip-hint" title="View details">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4" />
                                <path d="M12 8h.01" />
                            </svg>
                        </div>
                    )}

                    <div className="metric-card-3d__shine" />
                </div>

                {/* Back Face */}
                {infoContent && (
                    <div className="metric-card-3d__back">
                        <div className="metric-card-3d__back-content">
                            <div className="metric-card-3d__back-title">Details</div>
                            <div className="metric-card-3d__back-body">
                                {infoContent}
                            </div>
                        </div>
                        <div className="metric-card-3d__close-hint">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
                            </svg>
                            Click to flip back
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

/**
 * Skeleton loader for MetricCard
 */
export function MetricCardSkeleton({ delay = 0 }: { delay?: number }) {
    return (
        <div
            className="metric-card-3d metric-card-3d--skeleton"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="metric-card-3d__inner">
                <div className="metric-card-3d__front">
                    <div className="skeleton" style={{ width: 44, height: 44, borderRadius: '12px' }} />
                    <div className="metric-card-3d__content">
                        <div className="skeleton" style={{ width: 60, height: 24 }} />
                        <div className="skeleton" style={{ width: 80, height: 12, marginTop: 8 }} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MetricCard;
