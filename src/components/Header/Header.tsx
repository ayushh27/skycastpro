import { useEffect, useCallback } from 'react';
import { SearchBar } from '../SearchBar';
import './Header.css';

export interface HeaderProps {
    onSearch?: (query: string) => void;
    onLocationRequest?: () => void;
    onThemeToggle?: (theme: 'light' | 'dark') => void;
    currentTheme?: 'light' | 'dark';
}

/**
 * Premium 3D Header Component
 * 
 * Features glassmorphism styling, search bar, theme toggle,
 * and location button with smooth animations.
 */
export function Header({
    onSearch,
    onLocationRequest,
    onThemeToggle,
    currentTheme = 'dark',
}: HeaderProps) {
    const handleThemeClick = useCallback(() => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        onThemeToggle?.(newTheme);
    }, [currentTheme, onThemeToggle]);

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', currentTheme);
    }, [currentTheme]);

    return (
        <header className="header-3d">
            <div className="header-3d__nav">
                <div className="header-3d__container">
                    {/* Brand */}
                    <div className="header-3d__brand">
                        <div className="header-3d__logo">
                            <svg
                                className="header-3d__logo-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                            </svg>
                        </div>
                        <h1 className="header-3d__title">
                            <span className="header-3d__title-sky">Sky</span>
                            <span className="header-3d__title-cast">Cast</span>
                        </h1>
                    </div>

                    {/* Desktop Search - Hidden on Small Mobile */}
                    <div className="header-3d__search-desktop">
                        <SearchBar
                            onSearch={onSearch || (() => { })}
                            placeholder="Search city..."
                        />
                    </div>

                    {/* Actions */}
                    <div className="header-3d__actions">
                        {/* Theme Toggle */}
                        <button
                            className="header-3d__action-btn header-3d__theme-toggle"
                            onClick={handleThemeClick}
                            aria-label={`Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {currentTheme === 'dark' ? (
                                <svg className="header-3d__action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                                </svg>
                            ) : (
                                <svg className="header-3d__action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </svg>
                            )}
                        </button>

                        {/* Location Button */}
                        <button
                            className="header-3d__action-btn header-3d__location-toggle"
                            onClick={onLocationRequest}
                            aria-label="Get weather for current location"
                        >
                            <svg className="header-3d__action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Search Section - Dedicated Full-Width */}
            <div className="header-3d__search-mobile">
                <div className="header-3d__container">
                    <SearchBar
                        onSearch={onSearch || (() => { })}
                        placeholder="Search for a city..."
                        className="search-bar-3d--mobile"
                    />
                </div>
            </div>
        </header>
    );
}

export default Header;
