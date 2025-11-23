import express from "express";
import {
  getWeatherByCity,
  addFavoriteCity,
  getWeatherByCoordinates,
  getFavorites,
} from "../controllers/weatherController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/coordinates", getWeatherByCoordinates);
router.get("/favorites", protect, getFavorites);
router.post("/favorite", protect, addFavoriteCity);
router.get("/:city", getWeatherByCity);

export default router;
