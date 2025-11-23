// server/config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Kita ambil string rahasia dari .env
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Menampilkan log host agar kita tahu connect ke cluster mana
    console.log(`MongoDB Connected: ${conn.connection.host} 🚀`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Matikan server jika database gagal connect (agar kita sadar ada error)
    process.exit(1);
  }
};

export default connectDB;
