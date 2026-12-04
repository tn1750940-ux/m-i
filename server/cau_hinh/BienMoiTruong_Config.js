import dotenv from 'dotenv';

dotenv.config();

const phanTichDanhSachNguonCORS = (chuoiNguon) => {
  if (!chuoiNguon) {
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }
  return chuoiNguon
    .split(',')
    .map((nguon) => nguon.trim())
    .filter(Boolean);
};
/*
 * [GHI CHÚ HÀM]: phanTichDanhSachNguonCORS
 * - Chức năng: Chuyển chuỗi CLIENT_URLS từ biến môi trường thành mảng các domain Frontend được phép gọi API qua CORS.
 * - Kiến thức áp dụng: ES6 Arrow Function, String.prototype.split, Array.prototype.map/filter, cấu hình bảo mật CORS đa môi trường (local và production).
 */

export const bienMoiTruong = {
  cong: Number(process.env.PORT) || 5000,
  moiTruong: process.env.NODE_ENV || 'development',
  chuoiKetNoiMongo:
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/he_thong_thi_trac_nghiem',
  khoaBiMatJWT: process.env.JWT_SECRET || 'khoa_bi_mat_mac_dinh_chi_dung_khi_dev',
  thoiHanJWT: process.env.JWT_EXPIRES_IN || '7d',
  danhSachNguonCORS: phanTichDanhSachNguonCORS(process.env.CLIENT_URLS),
  thoiGianAnHanGiay: Number(process.env.THOI_GIAN_AN_HAN_GIAY) || 5,
  smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
  smtpPort: Number(process.env.SMTP_PORT) || 587,
  smtpUser: (process.env.SMTP_USER || '').trim(),
  smtpPass: (process.env.SMTP_PASS || '').replace(/\s+/g, ''),
  smtpFrom: process.env.SMTP_FROM || process.env.SMTP_USER || 'PTITTEST <no-reply@ptittest.vn>',
};

export const kiemTraBienMoiTruongBatBuoc = () => {
  const danhSachThieu = [];

  if (!process.env.MONGODB_URI) {
    danhSachThieu.push('MONGODB_URI');
  }
  if (!process.env.JWT_SECRET) {
    danhSachThieu.push('JWT_SECRET');
  }

  if (danhSachThieu.length > 0 && bienMoiTruong.moiTruong === 'production') {
    throw new Error(
      `Thiếu biến môi trường bắt buộc ở môi trường production: ${danhSachThieu.join(', ')}`
    );
  }

  if (danhSachThieu.length > 0) {
    console.warn(
      `[Cảnh báo cấu hình] Chưa khai báo trong .env: ${danhSachThieu.join(', ')} — đang dùng giá trị mặc định cho môi trường phát triển.`
    );
  }
};
/*
 * [GHI CHÚ HÀM]: kiemTraBienMoiTruongBatBuoc
 * - Chức năng: Kiểm tra các biến môi trường bảo mật quan trọng (MONGODB_URI, JWT_SECRET) ngay khi khởi động server, chặn chạy production nếu thiếu.
 * - Kiến thức áp dụng: Node.js process.env, dotenv, ES6 Template String, Error handling, nguyên tắc bảo mật không hard-code secret.
 */
