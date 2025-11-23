import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import weatherService from '../services/weatherService';
import Navbar from '../components/Navbar';
import SpotlightCard from '../components/SpotlightCard';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  MapPin, 
  Trash2, 
  Loader2, 
  CloudOff,
  TrendingUp,
  TrendingDown,
  RefreshCw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * Favorites - Manage and view all favorite cities
 */
const Favorites = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [favoritesWeather, setFavoritesWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    const result = await weatherService.getFavorites();
    if (result.success) {
      setFavorites(result.data);
      // Load weather for each favorite
      await loadAllWeatherData(result.data);
    }
    setLoading(false);
  };

  const loadAllWeatherData = async (favsList) => {
    const weatherPromises = favsList.map(fav => 
      weatherService.getWeatherByCity(fav.city)
    );
    
    const weatherResults = await Promise.all(weatherPromises);
    const weatherData = weatherResults
      .filter(result => result.success)
      .map(result => result.data);
    
    setFavoritesWeather(weatherData);
  };

  const handleRemoveFavorite = async (cityName) => {
    const result = await weatherService.removeFavorite(cityName);
    if (result.success) {
      await loadFavorites();
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadFavorites();
    setRefreshing(false);
  };

  const handleViewDetails = (cityName) => {
    navigate('/dashboard', { state: { searchCity: cityName } });
  };

  const getWeatherIcon = (condition) => {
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
    return icons[condition.toLowerCase()] || '🌤️';
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center pt-16">
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Loading favorites...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-900 to-gray-800 pt-20 pb-12 px-4">
        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                Your Favorites
              </h1>
              <p className="text-gray-400">
                {favorites.length} {favorites.length === 1 ? 'location' : 'locations'} saved
              </p>
            </div>
            <Button
              onClick={handleRefresh}
              disabled={refreshing}
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {/* Favorites Grid */}
          {favorites.length === 0 ? (
            <div className="text-center py-20">
              <CloudOff className="w-20 h-20 text-gray-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-400 mb-2">No favorites yet</h2>
              <p className="text-gray-500 mb-6">
                Start adding locations from the dashboard to see them here
              </p>
              <Button
                onClick={() => navigate('/dashboard')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Go to Dashboard
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoritesWeather.map((weather, index) => (
                <SpotlightCard
                  key={index}
                  className="group cursor-pointer"
                  spotlightColor="rgba(234, 179, 8, 0.15)"
                  onClick={() => handleViewDetails(weather.name)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-yellow-500" />
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {weather.name}
                        </h3>
                        <p className="text-sm text-gray-400">{weather.sys?.country}</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFavorite(weather.name);
                      }}
                      className="p-2 rounded-full hover:bg-red-500/20 transition-colors group-hover:opacity-100 opacity-0"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-5xl font-bold text-white mb-1">
                        {Math.round(weather.main?.temp)}°C
                      </p>
                      <p className="text-gray-400 capitalize">
                        {weather.weather?.[0]?.description}
                      </p>
                    </div>
                    <div className="text-6xl">
                      {getWeatherIcon(weather.weather?.[0]?.main || 'clear')}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-400 pt-4 border-t border-gray-700">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>H: {Math.round(weather.main?.temp_max)}°</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" />
                      <span>L: {Math.round(weather.main?.temp_min)}°</span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Favorites;
