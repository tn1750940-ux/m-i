import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiLayDanhSachNguoiDung = async (thamSo = {}) => {
  return mayKhachAxios.get('/users', { params: thamSo });
};
/*
 * [GHI CHÚ HÀM]: goiLayDanhSachNguoiDung
 * - Chức năng: Gọi GET /api/users (Admin) có tham số tìm kiếm, lọc vai trò/trạng thái, phân trang và sắp xếp trên server.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET Query Params.
 */

export const goiTaoNguoiDung = async (duLieu) => {
  return mayKhachAxios.post('/users', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiTaoNguoiDung
 * - Chức năng: Gọi POST /api/users để Admin tạo tài khoản mới kèm vai trò.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiCapNhatNguoiDung = async (id, duLieu) => {
  return mayKhachAxios.put(`/users/${id}`, duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiCapNhatNguoiDung
 * - Chức năng: Gọi PUT /api/users/:id cập nhật thông tin, vai trò hoặc đặt lại mật khẩu người dùng.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios PUT.
 */

export const goiChuyenTrangThaiKhoa = async (id, trangThai) => {
  return mayKhachAxios.patch(`/users/${id}/status`, { trangThai });
};
/*
 * [GHI CHÚ HÀM]: goiChuyenTrangThaiKhoa
 * - Chức năng: Gọi PATCH /api/users/:id/status khóa hoặc mở khóa tài khoản người dùng.
 * - Kiến thức áp dụng: HTTP PATCH, ES6 Template String, Async/Await.
 */

export const goiXoaNguoiDung = async (id) => {
  return mayKhachAxios.delete(`/users/${id}`);
};
/*
 * [GHI CHÚ HÀM]: goiXoaNguoiDung
 * - Chức năng: Gọi DELETE /api/users/:id xóa tài khoản chưa có dữ liệu thi liên quan.
 * - Kiến thức áp dụng: HTTP DELETE, ES6 Async/Await.
 */
