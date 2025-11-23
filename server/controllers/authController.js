import User from "../models/User.js";
import bcrypt from "bcryptjs"; // Library hasing password
import jwt from "jsonwebtoken";

// Controller untuk registrasi user baru
export const registerUser = async (req, res) => {
  try {
    // 1. Terima data
    const { username, email, password } = req.body;

    // 2. Validasi: Cek kelengkapan data
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Mohon lengkapi semua data" });
    }

    // 3. Cek apakah email sudah dipakai
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }

    // 4. Hashing Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5. Simpan ke Database
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    // 6. Response
    res.status(201).json({
      message: "Registrasi Berhasil",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// loginUser
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Cari user berdasarkan email
    const user = await User.findOne({ email });

    // 2. Cek apakah user ada DAN passwordnya cocok
    // bcrypt.compare membandingkan password mentah vs password hash di DB
    if (user && (await bcrypt.compare(password, user.password))) {
      // 3. Jika cocok, kirim data user + TOKEN
      res.json({
        _id: user.id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id), // <--- Kita buat tiketnya disini
      });
    } else {
      res.status(401).json({ message: "Email atau Password salah" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- HELPER FUNCTION: PEMBUAT TIKET (JWT) ---
const generateToken = (id) => {
  // Membuat token yang berisi ID user, berlaku selama 30 hari
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};
