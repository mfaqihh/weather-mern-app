/**
 * Utility Functions - Helper functions used throughout the app
 */

/**
 * Format timestamp to readable time string
 * @param {number} timestamp - Unix timestamp
 * @returns {string} Formatted time string
 */
export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Format timestamp to readable date string
 * @param {number} timestamp - Unix timestamp
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format timestamp to full date and time string
 * @param {number} timestamp - Unix timestamp
 * @returns {string} Formatted date and time string
 */
export const formatDateTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Convert Celsius to Fahrenheit
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} Temperature in Fahrenheit
 */
export const celsiusToFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32;
};

/**
 * Convert Fahrenheit to Celsius
 * @param {number} fahrenheit - Temperature in Fahrenheit
 * @returns {number} Temperature in Celsius
 */
export const fahrenheitToCelsius = (fahrenheit) => {
  return (fahrenheit - 32) * 5/9;
};

/**
 * Get temperature color based on value
 * @param {number} temp - Temperature value
 * @returns {string} Tailwind color class
 */
export const getTemperatureColor = (temp) => {
  if (temp < 10) return 'text-blue-400';
  if (temp < 20) return 'text-cyan-400';
  if (temp < 25) return 'text-green-400';
  if (temp < 30) return 'text-yellow-400';
  return 'text-red-400';
};

/**
 * Get weather condition icon emoji
 * @param {string} condition - Weather condition
 * @returns {string} Weather icon emoji
 */
export const getWeatherIcon = (condition) => {
  const icons = {
    clear: '☀️',
    clouds: '☁️',
    rain: '🌧️',
    drizzle: '🌦️',
    thunderstorm: '⛈️',
    snow: '❄️',
    mist: '🌫️',
    fog: '🌫️',
  };
  return icons[condition?.toLowerCase()] || '🌤️';
};

/**
 * Calculate wind direction from degrees
 * @param {number} degrees - Wind direction in degrees
 * @returns {string} Cardinal direction (N, NE, E, etc.)
 */
export const getWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

/**
 * Debounce function to limit API calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 50) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

/**
 * Check if value is valid (not null, undefined, or empty)
 * @param {any} value - Value to check
 * @returns {boolean} True if valid
 */
export const isValid = (value) => {
  return value !== null && value !== undefined && value !== '';
};

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export default {
  formatTime,
  formatDate,
  formatDateTime,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  getTemperatureColor,
  getWeatherIcon,
  getWindDirection,
  debounce,
  truncateText,
  isValid,
  capitalize,
};
