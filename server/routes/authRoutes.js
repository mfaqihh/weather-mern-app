import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';

const router = express.Router();

// Route: POST /register
router.post('/register', registerUser);

// Route: POST /login
router.post('/login', loginUser);

export default router;