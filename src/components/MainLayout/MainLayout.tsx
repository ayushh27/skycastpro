import { type ReactNode, useCallback } from 'react';
import { Header } from '../Header';
import './MainLayout.css';

interface MainLayoutProps {
    children: ReactNode;
    onSearch?: (query: string) => void;
    onLocationRequest?: () => void;
    showFooter?: boolean;
}

/**
 * MainLayout Component
 * Wraps all pages with consistent header, main content area, and footer
 * Uses Flexbox for vertical layout and CSS Grid for content organization
 */
export function MainLayout({
    children,
    onSearch,
    onLocationRequest,
    showFooter = true,
}: MainLayoutProps) {
    const handleLocationRequest = useCallback(() => {
        if (onLocationRequest) {
            onLocationRequest();
        } else {
            // Default geolocation handling
            if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        console.log('Location:', position.coords.latitude, position.coords.longitude);
                        // TODO: Trigger weather fetch for this location
                    },
                    (error) => {
                        console.error('Geolocation error:', error.message);
                    }
                );
            }
        }
    }, [onLocationRequest]);

    return (
        <div className="main-layout">
            {/* Header with search and navigation */}
            <Header
                onSearch={onSearch}
                onLocationRequest={handleLocationRequest}
            />

            {/* Main Content Area */}
            <main className="main-layout__content" role="main">
                <div className="main-layout__wrapper">
                    {children}
                </div>
            </main>

            {/* Footer */}
            {showFooter && (
                <footer className="main-layout__footer" role="contentinfo">
                    <div className="footer__content">
                        <div className="footer__brand">
                            <svg
                                className="footer__logo"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                            </svg>
                            <span>SkyCast Pro</span>
                        </div>

                        <p className="footer__text">
                            © {new Date().getFullYear()} SkyCast Pro. Weather data powered by OpenWeatherMap.
                        </p>

                        <nav className="footer__links" aria-label="Footer navigation">
                            <a href="#privacy" className="footer__link">Privacy</a>
                            <a href="#terms" className="footer__link">Terms</a>
                            <a href="#about" className="footer__link">About</a>
                        </nav>
                    </div>
                </footer>
            )}
        </div>
    );
}

export default MainLayout;
