# SkyCast Pro - Backend API Server

A Node.js/Express backend server that acts as a secure proxy for the OpenWeatherMap API.

## Features

- 🔐 **Secure API Proxy** - API key stored server-side
- ⚡ **In-Memory Caching** - Reduces API calls with configurable TTL
- 🛡️ **Rate Limiting** - Prevents abuse and protects API quota
- ✅ **Input Validation** - Validates all request parameters
- 🌍 **Geolocation Support** - Weather by coordinates
- 📝 **Standardized Errors** - Consistent JSON error responses

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather?city=<city>` | Current weather by city |
| GET | `/api/weather/coords?lat=<lat>&lon=<lon>` | Current weather by coordinates |
| GET | `/api/forecast?city=<city>` | 5-day forecast by city |
| GET | `/api/forecast/coords?lat=<lat>&lon=<lon>` | 5-day forecast by coordinates |
| GET | `/api/complete?city=<city>` | Weather + Forecast by city |
| GET | `/api/complete/coords?lat=<lat>&lon=<lon>` | Weather + Forecast by coordinates |
| GET | `/api/health` | Health check |
| GET | `/api/cache/stats` | Cache statistics |
| DELETE | `/api/cache` | Clear cache |

## Quick Start

```bash
# Install dependencies
cd server
npm install

# Copy environment file
cp .env.example .env
# Edit .env with your API key

# Start development server
npm run dev

# Production
npm start
```

## Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `NODE_ENV` | Environment | `development` |
| `WEATHER_API_KEY` | OpenWeather API key | Required |
| `CACHE_TTL` | Cache duration (seconds) | `600` |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | `900000` |
| `ALLOWED_ORIGINS` | CORS allowed origins | `http://localhost:5173` |

## Example Responses

### Success Response
```json
{
  "success": true,
  "data": {
    "location": {
      "name": "London",
      "country": "GB",
      "coordinates": { "lat": 51.5074, "lon": -0.1278 }
    },
    "current": {
      "temp": 15,
      "feelsLike": 14,
      "humidity": 72,
      "description": "overcast clouds",
      "iconUrl": "https://openweathermap.org/img/wn/04d@4x.png"
    },
    "cached": true
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "City not found. Please check the spelling and try again."
  }
}
```

### Validation Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters",
    "details": [
      {
        "field": "city",
        "message": "City name is required"
      }
    ]
  }
}
```

## Architecture

```
server/
├── src/
│   ├── index.js         # Main Express server
│   ├── config.js        # Environment configuration
│   ├── routes.js        # API route definitions
│   ├── weatherService.js # Weather API proxy
│   ├── cache.js         # In-memory caching
│   ├── middleware.js    # Express middleware
│   └── errors.js        # Error handling
├── .env                 # Environment variables
├── .env.example         # Example env file
└── package.json         # Dependencies
```

## License

MIT
