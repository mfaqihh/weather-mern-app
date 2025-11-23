import axios from 'axios';
import { toast } from 'react-hot-toast';

const API_URL = '/api/weather';

/**
 * Weather Service - Handle all weather related API calls
 */
class WeatherService {
  /**
   * Get weather by city name
   * @param {string} city - City name
   * @returns {Promise<Object>} Weather data
   */
  async getWeatherByCity(city) {
    try {
      const response = await axios.get(`${API_URL}/${city}`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch weather data';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  /**
   * Get weather by coordinates
   * @param {number} lat - Latitude
   * @param {number} lon - Longitude
   * @returns {Promise<Object>} Weather data
   */
  async getWeatherByCoordinates(lat, lon) {
    try {
      const response = await axios.get(`${API_URL}/coordinates?lat=${lat}&lon=${lon}`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch weather data';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  /**
   * Get 5-day forecast by city
   * @param {string} city - City name
   * @returns {Promise<Object>} Forecast data
   */
  async getForecast(city) {
    try {
      const response = await axios.get(`${API_URL}/forecast/${city}`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch forecast data';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  /**
   * Get user's favorite cities
   * @returns {Promise<Array>} Array of favorite cities
   */
  async getFavorites() {
    try {
      const response = await axios.get(`${API_URL}/favorites`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch favorites';
      toast.error(message);
      return { success: false, error: message, data: [] };
    }
  }

  /**
   * Add city to favorites
   * @param {string} city - City name
   * @returns {Promise<Object>} Updated favorites
   */
  async addFavorite(city) {
    try {
      const response = await axios.post(`${API_URL}/favorites`, { city });
      toast.success(`${city} added to favorites!`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add favorite';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  /**
   * Remove city from favorites
   * @param {string} city - City name
   * @returns {Promise<Object>} Updated favorites
   */
  async removeFavorite(city) {
    try {
      const response = await axios.delete(`${API_URL}/favorites/${city}`);
      toast.success(`${city} removed from favorites`);
      return { success: true, data: response.data };
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove favorite';
      toast.error(message);
      return { success: false, error: message };
    }
  }

  /**
   * Get current location using browser's geolocation API
   * @returns {Promise<Object>} Coordinates {lat, lon}
   */
  async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        toast.error('Geolocation is not supported by your browser');
        reject(new Error('Geolocation not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          let message = 'Failed to get your location';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              message = 'Location permission denied';
              break;
            case error.POSITION_UNAVAILABLE:
              message = 'Location information unavailable';
              break;
            case error.TIMEOUT:
              message = 'Location request timeout';
              break;
          }
          toast.error(message);
          reject(error);
        }
      );
    });
  }
}

export default new WeatherService();
