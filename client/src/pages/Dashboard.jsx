import { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import weatherService from '../services/weatherService';
import Navbar from '../components/Navbar';
import SpotlightCard from '../components/SpotlightCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Search,
  MapPin,
  Wind,
  Droplets,
  Thermometer,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  CloudRain,
  Star,
  StarOff,
  Loader2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { gsap } from 'gsap';

/**
 * Dashboard - Main weather dashboard with comprehensive features
 */
const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  
  const mainCardRef = useRef(null);
  const statsCardsRef = useRef([]);
  const forecastRef = useRef(null);

  useEffect(() => {
    initializeDashboard();
  }, []);

  useEffect(() => {
    // Run animations after weather data loads
    if (weather && !initialLoading) {
      animateEntrance();
    }
  }, [weather, initialLoading]);

  const animateEntrance = () => {
    const ctx = gsap.context(() => {
      if (mainCardRef.current) {
        gsap.fromTo(
          mainCardRef.current,
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
        );
      }

      gsap.fromTo(
        statsCardsRef.current.filter(Boolean),
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          ease: 'power3.out', 
          stagger: 0.1,
          delay: 0.3 
        }
      );

      if (forecastRef.current && forecastRef.current.children) {
        gsap.fromTo(
          forecastRef.current.children,
          { x: -20, opacity: 0 },
          { 
            x: 0, 
            opacity: 1, 
            duration: 0.5, 
            ease: 'power3.out', 
            stagger: 0.08,
            delay: 0.5 
          }
        );
      }
    });

    return () => ctx.revert();
  };

  const initializeDashboard = async () => {
    setInitialLoading(true);
    
    // Fetch favorites first
    if (user) {
      await fetchFavorites();
    }

    // Try to get location-based weather
    try {
      const coords = await weatherService.getCurrentLocation();
      const result = await weatherService.getWeatherByCoordinates(coords.lat, coords.lon);
      if (result.success) {
        setWeather(result.data);
      }
    } catch (error) {
      console.log('Location access denied or unavailable');
    }
    
    setInitialLoading(false);
  };

  const fetchFavorites = async () => {
    const result = await weatherService.getFavorites();
    if (result.success) {
      setFavorites(result.data);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setSearchLoading(true);
    const result = await weatherService.getWeatherByCity(city);
    if (result.success) {
      setWeather(result.data);
    }
    setSearchLoading(false);
    setCity('');
  };

  const toggleFavorite = async (cityName) => {
    const isFavorite = favorites.some(fav => fav?.city?.toLowerCase() === cityName?.toLowerCase());
    
    if (isFavorite) {
      const result = await weatherService.removeFavorite(cityName);
      if (result.success) {
        await fetchFavorites();
      }
    } else {
      const result = await weatherService.addFavorite(cityName);
      if (result.success) {
        await fetchFavorites();
      }
    }
  };

  const loadFavoriteCity = async (cityName) => {
    setLoading(true);
    const result = await weatherService.getWeatherByCity(cityName);
    if (result.success) {
      setWeather(result.data);
    }
    setLoading(false);
  };

  const isCityFavorite = (cityName) => {
    if (!cityName) return false;
    return favorites.some(fav => fav?.city?.toLowerCase() === cityName.toLowerCase());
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

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  if (initialLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-linear-to-b from-gray-900 via-gray-900 to-gray-800 flex items-center justify-center pt-16">
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-400 text-lg">Loading dashboard...</p>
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
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Welcome back, <span className="text-blue-500">{user?.username}</span>! 👋
            </h1>
            <p className="text-gray-400">Here's your weather dashboard</p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-8">
            <div className="flex gap-3 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search for a city..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 h-12"
                />
              </div>
              <Button
                type="submit"
                disabled={searchLoading || !city.trim()}
                className="bg-blue-600 hover:bg-blue-700 h-12 px-6"
              >
                {searchLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  'Search'
                )}
              </Button>
            </div>
          </form>

          {/* Main Weather Card */}
          {weather ? (
            <div ref={mainCardRef}>
              <SpotlightCard className="mb-8" spotlightColor="rgba(59, 130, 246, 0.15)">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <h2 className="text-2xl md:text-3xl font-bold text-white">
                        {weather.name}, {weather.sys?.country}
                      </h2>
                      <button
                        onClick={() => toggleFavorite(weather.name)}
                        className="ml-2 p-2 rounded-full hover:bg-gray-800 transition-colors"
                      >
                        {isCityFavorite(weather.name) ? (
                          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        ) : (
                          <StarOff className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                    <p className="text-gray-400 mb-4">{formatDate(weather.dt)}</p>
                    <p className="text-6xl md:text-8xl font-bold text-white mb-2">
                      {Math.round(weather.main?.temp)}°C
                    </p>
                    <p className="text-xl text-gray-300 capitalize">
                      {weather.weather?.[0]?.description}
                    </p>
                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>H: {Math.round(weather.main?.temp_max)}°</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingDown className="w-4 h-4" />
                        <span>L: {Math.round(weather.main?.temp_min)}°</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-8xl">
                    {getWeatherIcon(weather.weather?.[0]?.main || 'clear')}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ) : (
            <div className="mb-8 p-12 text-center bg-gray-800/50 rounded-2xl border border-gray-700">
              <AlertCircle className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">Search for a city to see weather information</p>
            </div>
          )}

          {/* Weather Stats Grid */}
          {weather && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                {
                  icon: Thermometer,
                  label: 'Feels Like',
                  value: `${Math.round(weather.main?.feels_like)}°C`,
                  color: 'text-orange-500',
                },
                {
                  icon: Droplets,
                  label: 'Humidity',
                  value: `${weather.main?.humidity}%`,
                  color: 'text-blue-500',
                },
                {
                  icon: Wind,
                  label: 'Wind Speed',
                  value: `${weather.wind?.speed} m/s`,
                  color: 'text-cyan-500',
                },
                {
                  icon: Gauge,
                  label: 'Pressure',
                  value: `${weather.main?.pressure} hPa`,
                  color: 'text-purple-500',
                },
                {
                  icon: Eye,
                  label: 'Visibility',
                  value: `${(weather.visibility / 1000).toFixed(1)} km`,
                  color: 'text-green-500',
                },
                {
                  icon: CloudRain,
                  label: 'Cloudiness',
                  value: `${weather.clouds?.all}%`,
                  color: 'text-gray-400',
                },
                {
                  icon: Sunrise,
                  label: 'Sunrise',
                  value: formatTime(weather.sys?.sunrise),
                  color: 'text-yellow-500',
                },
                {
                  icon: Sunset,
                  label: 'Sunset',
                  value: formatTime(weather.sys?.sunset),
                  color: 'text-orange-500',
                },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    ref={(el) => (statsCardsRef.current[index] = el)}
                    className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:bg-gray-800/70 transition-colors"
                  >
                    <Icon className={`w-6 h-6 ${stat.color} mb-2`} />
                    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-white text-lg font-semibold">{stat.value}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* 5-Day Forecast - Commented out until backend endpoint is ready */}
          {/* {forecast && forecast.list && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h3>
              <div 
                ref={forecastRef}
                className="grid grid-cols-2 md:grid-cols-5 gap-4"
              >
                {forecast.list
                  .filter((_, index) => index % 8 === 0)
                  .slice(0, 5)
                  .map((day, index) => (
                    <div
                      key={index}
                      className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 text-center hover:bg-gray-800/70 transition-colors"
                    >
                      <p className="text-gray-400 text-sm mb-2">{formatDate(day.dt)}</p>
                      <div className="text-4xl mb-2">
                        {getWeatherIcon(day.weather?.[0]?.main || 'clear')}
                      </div>
                      <p className="text-white text-xl font-semibold mb-1">
                        {Math.round(day.main?.temp)}°C
                      </p>
                      <p className="text-gray-400 text-xs capitalize">
                        {day.weather?.[0]?.description}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )} */}

          {/* Quick Access Favorites */}
          {favorites.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-500" />
                Your Favorites
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {favorites.map((fav, index) => (
                  <button
                    key={index}
                    onClick={() => loadFavoriteCity(fav.city)}
                    className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 hover:bg-gray-800 hover:border-blue-500 transition-all group"
                  >
                    <MapPin className="w-5 h-5 text-blue-400 mb-2 mx-auto group-hover:scale-110 transition-transform" />
                    <p className="text-white font-medium">{fav.city}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;