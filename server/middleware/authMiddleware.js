import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  // 1. Cek apakah ada token di Header (Format: "Bearer <token>")
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Ambil tokennya saja (buang kata "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // 3. Dekripsi token menggunakan Kunci Rahasia
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Cari user pemilik token itu di database, lalu tempel ke request
      // (-password artinya: ambil data user KECUALI passwordnya)
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Lanjut ke fungsi berikutnya (Controller)
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};