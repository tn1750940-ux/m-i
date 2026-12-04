import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiDangKy = async (duLieu) => {
  return mayKhachAxios.post('/auth/register', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiDangKy
 * - Chức năng: Gửi POST /api/auth/register để đăng ký tài khoản Thí sinh mới.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST, RESTful API client.
 */

export const goiDangNhap = async (duLieu) => {
  return mayKhachAxios.post('/auth/login', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiDangNhap
 * - Chức năng: Gửi POST /api/auth/login để xác thực email/mật khẩu và nhận về JWT token cùng thông tin người dùng.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiLayThongTinCaNhan = async () => {
  return mayKhachAxios.get('/auth/me');
};
/*
 * [GHI CHÚ HÀM]: goiLayThongTinCaNhan
 * - Chức năng: Gửi GET /api/auth/me xác minh phiên đăng nhập hiện tại và tải thông tin mới nhất từ server.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET kèm Bearer Token tự động.
 */

export const goiCapNhatHoSo = async (duLieu) => {
  return mayKhachAxios.put('/auth/profile', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiCapNhatHoSo
 * - Chức năng: Gửi PUT /api/auth/profile cập nhật họ tên, mã số và ảnh đại diện người dùng.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios PUT.
 */

export const goiDoiMatKhau = async (duLieu) => {
  return mayKhachAxios.put('/auth/change-password', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiDoiMatKhau
 * - Chức năng: Gửi PUT /api/auth/change-password để đổi mật khẩu có kiểm tra mật khẩu cũ ở server.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios PUT.
 */

export const goiYeuCauQuenMatKhau = async (duLieu) => {
  return mayKhachAxios.post('/auth/forgot-password', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiYeuCauQuenMatKhau
 * - Chức năng: Gửi POST /api/auth/forgot-password yêu cầu máy chủ gửi mã xác minh OTP 6 chữ số tới email người dùng.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiXacNhanDatLaiMatKhau = async (duLieu) => {
  return mayKhachAxios.post('/auth/reset-password', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiXacNhanDatLaiMatKhau
 * - Chức năng: Gửi POST /api/auth/reset-password kèm email, mã OTP 6 chữ số và mật khẩu mới để khôi phục tài khoản.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */
