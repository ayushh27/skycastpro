import { useState, useCallback, useRef, useEffect } from 'react';
import './SearchBar.css';

export interface SearchBarProps {
    onSearch: (query: string) => void;
    isLoading?: boolean;
    placeholder?: string;
    defaultValue?: string;
    className?: string;
}

/**
 * Premium 3D SearchBar Component
 * 
 * Features neumorphic styling with glow effects on focus.
 */
export function SearchBar({
    onSearch,
    isLoading = false,
    placeholder = 'Search for a city...',
    defaultValue = '',
    className = '',
}: SearchBarProps) {
    const [query, setQuery] = useState(defaultValue);
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            if (query.trim() && !isLoading) {
                onSearch(query.trim());
            }
        },
        [query, isLoading, onSearch]
    );

    const handleClear = useCallback(() => {
        setQuery('');
        inputRef.current?.focus();
    }, []);

    // Keyboard shortcut
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const classes = [
        'search-bar-3d',
        isFocused && 'search-bar-3d--focused',
        isLoading && 'search-bar-3d--loading',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <form className={classes} onSubmit={handleSubmit}>
            {/* Search Icon */}
            <svg
                className="search-bar-3d__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
            </svg>

            {/* Input */}
            <input
                ref={inputRef}
                type="text"
                className="search-bar-3d__input"
                placeholder={placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                disabled={isLoading}
                aria-label="Search for a city"
            />

            {/* Clear button */}
            {query && !isLoading && (
                <button
                    type="button"
                    className="search-bar-3d__clear"
                    onClick={handleClear}
                    aria-label="Clear search"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                </button>
            )}

            {/* Loading spinner */}
            {isLoading && (
                <div className="search-bar-3d__spinner" />
            )}

            {/* Submit button */}
            <button
                type="submit"
                className="search-bar-3d__submit"
                disabled={isLoading || !query.trim()}
                aria-label="Search"
            >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </button>

            {/* Glow effect */}
            <div className="search-bar-3d__glow" />
        </form>
    );
}

export default SearchBar;
