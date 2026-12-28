import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import cors from 'cors';
import guestRoutes from './routes/guestRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', guestRoutes);

// Kết nối MongoDB và khởi động server
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('✅ Đã kết nối MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server chạy tại http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Lỗi kết nối MongoDB:', err.message);
  });