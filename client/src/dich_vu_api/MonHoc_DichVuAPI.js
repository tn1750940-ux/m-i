import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiLayDanhSachMonHoc = async (thamSo = {}) => {
  return mayKhachAxios.get('/subjects', { params: thamSo });
};
/*
 * [GHI CHÚ HÀM]: goiLayDanhSachMonHoc
 * - Chức năng: Gọi GET /api/subjects lấy danh sách môn học kèm thống kê số câu hỏi và số đề thi.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET Query Params.
 */

export const goiTaoMonHoc = async (duLieu) => {
  return mayKhachAxios.post('/subjects', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiTaoMonHoc
 * - Chức năng: Gọi POST /api/subjects (Admin) tạo môn học mới.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiCapNhatMonHoc = async (id, duLieu) => {
  return mayKhachAxios.put(`/subjects/${id}`, duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiCapNhatMonHoc
 * - Chức năng: Gọi PUT /api/subjects/:id (Admin) sửa thông tin môn học.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios PUT.
 */

export const goiXoaMonHoc = async (id) => {
  return mayKhachAxios.delete(`/subjects/${id}`);
};
/*
 * [GHI CHÚ HÀM]: goiXoaMonHoc
 * - Chức năng: Gọi DELETE /api/subjects/:id (Admin) xóa môn học chưa được sử dụng.
 * - Kiến thức áp dụng: HTTP DELETE, ES6 Async/Await.
 */
