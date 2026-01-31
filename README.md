# 🌦️ SkyCast Pro - Premium Weather Forecasting

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![OpenWeatherMap](https://img.shields.io/badge/OpenWeather-API-EB6E4B?style=for-the-badge&logo=openweathermap&logoColor=white)](https://openweathermap.org/)

**SkyCast Pro** is a high-end, futuristic weather forecasting application designed for users who value both precision and aesthetics. built with a hybrid design system of **3D Glassmorphism** and **Neumorphism**, it offers an immersive experience that feels "alive" and atmospheric.

---

## ✨ Key Features

### 🚀 Advanced Interactivity
- **3D Flip Metric Cards**: Experience data depth with interactive cards. Click on the Air Quality Index (AQI) card to see a full 3D flip animation revealing detailed scale information.
- **Graphical Progress Indicators**: Real-time visual feedback for Humidity, Wind Speed, Visibility, and AQI using sleek, integrated progress bars.
- **Micro-Animations**: Ambient floating background orbs and smooth transition effects that react to user focus and interaction.

### 📱 Premium Mobile UX
- **Two-Tier Navigation**: A clean, breathable mobile header that limits top-level clutter.
- **Thumb-Friendly Search**: A dedicated, full-width search section positioned perfectly for mobile reach.
- **Responsive Layouts**: Optimized grid systems that switch to a single column on narrow devices (320px+) to prevent UI truncation.

### 🎨 Visual Excellence
- **Hybrid Glassmorphism**: High-quality blur effects, multi-layered shadows, and 3D depth.
- **Aurora Search Bar**: An interactive search input with a colorful "aurora" glow effect on focus.
- **Sun-Times Modernization**: Beautifully structured Sunrise and Sunset information with custom icon boxes and soft glow effects.
- **Dynamic Themes**: Full support for High-Contrast Dark Mode and detailed Light Mode with consistent glassmorphism across both.

---

## 🛠️ Technology Stack

- **Frontend**: React (Hooks, Context)
- **Language**: TypeScript (Strongly Typed)
- **Styling**: Vanilla CSS (Custom 3D Engines & Flex/Grid)
- **API**: OpenWeatherMap (Current Weather, 5-Day Forecast, AQI)
- **Build Tool**: Vite

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- An API Key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/skycast-pro-app.git
   cd skycast-pro-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   VITE_WEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
src/
├── components/     # UI Components (Header, MetricCard, WeatherCard, etc.)
├── config/         # Environment & API configurations
├── hooks/          # Custom React hooks (useWeather, etc.)
├── services/       # API integration logic
├── styles/         # Global design system & layout styles
└── App.tsx         # Main dashboard layout
```

---

## 🎨 Design Philosophy

SkyCast Pro is built on the principle of **"Informed Beauty."** We believe that weather data shouldn't just be readable; it should be felt. Every shadow, rotation, and gradient is carefully tuned to reflect the atmospheric nature of the weather itself.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Developed with ❤️ by [Your Name/Team]
