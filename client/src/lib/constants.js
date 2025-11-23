/**
 * Constants - Application-wide constants
 */

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
  },
  WEATHER: {
    BY_CITY: '/api/weather',
    BY_COORDINATES: '/api/weather/coordinates',
    FORECAST: '/api/weather/forecast',
    FAVORITES: '/api/weather/favorites',
  },
};

// Weather condition icons mapping
export const WEATHER_ICONS = {
  clear: '☀️',
  clouds: '☁️',
  rain: '🌧️',
  drizzle: '🌦️',
  thunderstorm: '⛈️',
  snow: '❄️',
  mist: '🌫️',
  fog: '🌫️',
  smoke: '🌫️',
  haze: '🌫️',
  dust: '🌫️',
  sand: '🌫️',
  ash: '🌋',
  squall: '💨',
  tornado: '🌪️',
};

// Temperature thresholds
export const TEMP_THRESHOLDS = {
  COLD: 10,
  COOL: 20,
  WARM: 25,
  HOT: 30,
};

// Local storage keys
export const STORAGE_KEYS = {
  USER: 'user',
  TOKEN: 'token',
  THEME: 'theme',
  TEMP_UNIT: 'temperatureUnit',
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  FAVORITES: '/favorites',
  SETTINGS: '/settings',
};

// Animation durations (in seconds)
export const ANIMATION_DURATION = {
  FAST: 0.3,
  NORMAL: 0.5,
  SLOW: 0.8,
};

export default {
  API_ENDPOINTS,
  WEATHER_ICONS,
  TEMP_THRESHOLDS,
  STORAGE_KEYS,
  ROUTES,
  ANIMATION_DURATION,
};
