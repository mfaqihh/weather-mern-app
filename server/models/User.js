// server/models/User.js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true, // Wajib diisi
    trim: true      // Hapus spasi depan/belakang
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true // Ubah jadi huruf kecil semua
  },
  password: {
    type: String,
    required: true,
    minlength: 6    // Minimal 6 karakter
  },
  // Tempat menyimpan kota favorit (Nanti dipakai)
  savedLocations: [
    {
      cityName: String,
      country: String
    }
  ]
}, {
  timestamps: true // Otomatis catat tanggal dibuat & diedit
});

const User = mongoose.model('User', UserSchema);
export default User;