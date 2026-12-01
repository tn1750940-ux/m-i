import mongoose from 'mongoose';
import { bienMoiTruong } from './BienMoiTruong_Config.js';

export const ketNoiCoSoDuLieu = async () => {
  try {
    mongoose.set('strictQuery', true);

    const ketNoi = await mongoose.connect(bienMoiTruong.chuoiKetNoiMongo, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      `[MongoDB] Kết nối thành công tới máy chủ: ${ketNoi.connection.host} (CSDL: ${ketNoi.connection.name})`
    );
    return ketNoi;
  } catch (loi) {
    console.error(`[MongoDB] Lỗi kết nối cơ sở dữ liệu: ${loi.message}`);
    throw loi;
  }
};
/*
 * [GHI CHÚ HÀM]: ketNoiCoSoDuLieu
 * - Chức năng: Khởi tạo kết nối tới MongoDB (Local hoặc MongoDB Atlas) thông qua Mongoose ODM bằng chuỗi kết nối trong file .env.
 * - Kiến thức áp dụng: ES6 Async/Await, Try/Catch, Mongoose connect(), Template String, tách biệt tầng cấu hình cơ sở dữ liệu.
 */

export const ngatKetNoiCoSoDuLieu = async () => {
  await mongoose.connection.close();
  console.log('[MongoDB] Đã đóng kết nối cơ sở dữ liệu an toàn.');
};
/*
 * [GHI CHÚ HÀM]: ngatKetNoiCoSoDuLieu
 * - Chức năng: Đóng kết nối MongoDB an toàn khi kết thúc script seed dữ liệu hoặc tắt server (graceful shutdown).
 * - Kiến thức áp dụng: ES6 Async/Await, Mongoose connection lifecycle management.
 */
