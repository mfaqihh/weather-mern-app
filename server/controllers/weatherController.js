import axios from "axios";
import User from "../models/User.js";

// @desc    Get weather data from OpenWeatherMap (Proxy)
// @route   GET /api/weather/:city
// @access  Public
export const getWeatherByCity = async (req, res) => {
  const { city } = req.params;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  try {
    // Backend yang request ke OpenWeatherMap (Bukan Frontend)
    // Ini agar API KEY kita aman di server
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    // Handle jika kota tidak ditemukan (404 dari OpenWeather)
    if (error.response) {
      res
        .status(error.response.status)
        .json({ message: error.response.data.message });
    } else {
      res.status(500).json({ message: "Server Error" });
    }
  }
};

// @desc    Add city to user favorites
// @route   POST /api/weather/favorite
// @access  Private (Butuh Token)
export const addFavoriteCity = async (req, res) => {
  const { city, country } = req.body;
  const userId = req.user._id;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    const isCityExists = user.savedLocations.some(
      (loc) => loc && loc.city && loc.city.toLowerCase() === city.toLowerCase()
    );

    if (isCityExists) {
      return res
        .status(400)
        .json({ message: "Kota ini sudah ada di favorit Anda" });
    }

    user.savedLocations.push({ city, country });
    await user.save();

    res.status(201).json(user.savedLocations);
  } catch (error) {
    console.error("Error saving favorite:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getWeatherByCoordinates = async (req, res) => {
  const { lat, lon } = req.query;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data lokasi" });
  }
};

export const getFavorites = async (req, res) => {
  try {
    // req.user sudah ditempel oleh middleware
    const user = await User.findById(req.user._id);
    res.json(user.savedLocations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
