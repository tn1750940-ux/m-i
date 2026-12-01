import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiLayTongQuanHeThong = async () => {
  return mayKhachAxios.get('/statistics/overview');
};
/*
 * [GHI CHÚ HÀM]: goiLayTongQuanHeThong
 * - Chức năng: Gọi GET /api/statistics/overview lấy các chỉ số tổng quan toàn hệ thống cho Admin và Giảng viên.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET.
 */

export const goiLayThongKeVaPhoDiem = async (deThiId) => {
  return mayKhachAxios.get(`/exams/${deThiId}/statistics`);
};
/*
 * [GHI CHÚ HÀM]: goiLayThongKeVaPhoDiem
 * - Chức năng: Gọi GET /api/exams/:id/statistics nhận điểm trung bình, tỷ lệ đạt và mảng dữ liệu phổ điểm tính từ MongoDB Aggregation Pipeline.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios GET.
 */

export const goiLayBangDiemDeThi = async (deThiId, thamSo = {}) => {
  return mayKhachAxios.get(`/exams/${deThiId}/leaderboard`, { params: thamSo });
};
/*
 * [GHI CHÚ HÀM]: goiLayBangDiemDeThi
 * - Chức năng: Gọi GET /api/exams/:id/leaderboard lấy bảng điểm và xếp hạng thí sinh có phân trang, tìm kiếm và sắp xếp trên server.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios GET Query Params.
 */
