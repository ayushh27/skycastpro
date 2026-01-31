import { useState, useCallback, useEffect } from 'react';
import {
  Header,
  WeatherCard,
  MetricCard,
  MetricCardSkeleton,
  HourlyForecast,
  Forecast,
  Footer,
} from './components';

import { useWeather } from './hooks/useWeather';
import { getErrorMessage } from './components/ErrorMessage';
import './styles/index.css';
import './App.css';

/**
 * SkyCast Pro - Premium 3D Weather Dashboard
 * 
 * A modern weather application with neumorphism + glassmorphism styling,
 * animated weather icons, and atmospheric effects.
 */
function App() {
  // Detect system preference for initial theme
  const getSystemTheme = (): 'light' | 'dark' => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  };

  const [theme, setTheme] = useState<'light' | 'dark'>(getSystemTheme);

  // Apply theme to document on mount and change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const {

    weather,
    forecast,
    hourly,
    isLoading,
    error,
    searchCity,
    fetchByLocation,
  } = useWeather();

  const handleSearch = useCallback(
    (query: string) => {
      searchCity(query);
    },
    [searchCity]
  );

  const handleLocationRequest = useCallback(() => {
    fetchByLocation();
  }, [fetchByLocation]);

  const handleThemeToggle = useCallback((newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
  }, []);

  // Format visibility in km
  const formatVisibility = (visibility: number) => {
    return (visibility / 1000).toFixed(1);
  };

  return (
    <div className="app" data-theme={theme}>

      {/* Header */}
      <Header
        onSearch={handleSearch}
        onLocationRequest={handleLocationRequest}
        onThemeToggle={handleThemeToggle}
        currentTheme={theme}
      />

      {/* Main Content */}
      <main className="dashboard">
        <div className="dashboard__container container">
          {/* Refined Hero / Top Info Section */}
          <section className="dashboard__hero">
            <h2 className="dashboard__title">
              SkyCast <span className="gradient-text">Pro</span>
              {weather?.alerts && weather.alerts.length > 0 && (
                <div className="dashboard__alerts">
                  {weather.alerts.map((alert, index) => (
                    <span key={index} className="dashboard__alert-pill" title={alert.description}>
                      {alert.event}
                    </span>
                  ))}
                </div>
              )}
            </h2>
            <p className="dashboard__subtitle">
              Precision forecasting for a modern world
            </p>
          </section>

          {/* Main Content Grid */}
          <div className="dashboard__main-content">
            {/* Top Row: Primary Weather & Current Metrics */}
            <div className="dashboard__top-row">
              <section className="dashboard__weather-card">
                <WeatherCard
                  weather={weather}
                  isLoading={isLoading}
                  error={error ? getErrorMessage(error) : null}
                />
              </section>

              <section className="dashboard__metrics">
                <h3 className="dashboard__section-title">Current Conditions</h3>
                <div className="dashboard__metrics-grid">
                  {isLoading ? (
                    <>
                      <MetricCardSkeleton delay={0} />
                      <MetricCardSkeleton delay={100} />
                      <MetricCardSkeleton delay={200} />
                      <MetricCardSkeleton delay={300} />
                      <MetricCardSkeleton delay={400} />
                    </>
                  ) : weather ? (
                    <>
                      <MetricCard
                        icon={
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
                          </svg>
                        }
                        value={weather.current.humidity}
                        unit="%"
                        label="Humidity"
                        accent="info"
                        showProgress
                        progressValue={weather.current.humidity}
                        delay={0}
                      />
                      <MetricCard
                        icon={
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
                            <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
                            <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
                          </svg>
                        }
                        value={weather.current.windSpeed}
                        unit="m/s"
                        label="Wind Speed"
                        accent="primary"
                        showProgress
                        progressValue={(weather.current.windSpeed / 20) * 100}
                        delay={100}
                      />
                      <MetricCard
                        icon={
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                        }
                        value={weather.current.pressure}
                        unit="hPa"
                        label="Air Pressure"
                        accent="warm"
                        delay={200}
                      />
                      <MetricCard
                        icon={
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        }
                        value={formatVisibility(weather.current.visibility)}
                        unit="km"
                        label="Visibility"
                        accent="success"
                        showProgress
                        progressValue={(weather.current.visibility / 10000) * 100}
                        delay={300}
                      />
                      {weather.aqi && (
                        <MetricCard
                          icon={
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M12 9v4" />
                              <path d="M12 17h.01" />
                              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                            </svg>
                          }
                          value={weather.aqi.value}
                          unit="/ 5"
                          label="Air Quality"
                          status={weather.aqi.status}
                          statusColor={weather.aqi.color}
                          accent="warm"
                          showProgress
                          progressValue={(weather.aqi.value / 5) * 100}
                          delay={400}
                          infoContent={
                            <div className="aqi-scale">
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>1-2:</span> <span style={{ color: '#10b981' }}>Good</span></div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>3:</span> <span style={{ color: '#f59e0b' }}>Moderate</span></div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>4-5:</span> <span style={{ color: '#ef4444' }}>Danger</span></div>
                              <div style={{ fontSize: '10px', marginTop: '4px', opacity: 0.8 }}>Scale defines pollution level from 1 to 5.</div>
                            </div>
                          }
                        />
                      )}



                    </>
                  ) : null}
                </div>
              </section>
            </div>

            {/* Hourly Forecast Timeline */}
            <section className="dashboard__hourly">
              <h3 className="dashboard__section-title">Next 24 Hours</h3>
              <HourlyForecast hourly={hourly} isLoading={isLoading} />
            </section>

            {/* Bottom Row: Full Width Forecast */}
            <section className="dashboard__forecast">
              <h3 className="dashboard__section-title">5-Day Forecast</h3>
              <Forecast forecast={forecast} isLoading={isLoading} />
            </section>
          </div>

        </div>
      </main>


      {/* Ambient Background Effects */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-bg__orb ambient-bg__orb--1" />
        <div className="ambient-bg__orb ambient-bg__orb--2" />
        <div className="ambient-bg__orb ambient-bg__orb--3" />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
