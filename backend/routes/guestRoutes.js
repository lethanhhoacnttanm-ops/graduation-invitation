import express from 'express';
const router = express.Router();
import Guest from '../models/Guest.js';

function normalizeName(name = '') {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

// Lưu tên khách mời (chống trùng theo tên đã chuẩn hóa)
router.post('/guests', async (req, res) => {
  try {
    const cleanName = (req.body.fullName || '').trim().replace(/\s+/g, ' ');
    if (!cleanName) {
      return res.status(400).json({ message: 'Họ và tên không được để trống.' });
    }

    const normalizedName = normalizeName(cleanName);

    const guest = await Guest.findOneAndUpdate(
      { normalizedName },
      {
        $setOnInsert: { fullName: cleanName, normalizedName },
        $set: { updatedAt: new Date() },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.status(200).json({
      message: 'Lưu thông tin thành công!',
      data: guest,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Lấy danh sách khách mời (mới nhất lên đầu)
router.get('/guests', async (req, res) => {
  try {
    const guests = await Guest.find().sort({ updatedAt: -1, createdAt: -1 });
    return res.status(200).json({ data: guests });
  } catch (error) {
    return res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});
export default router;