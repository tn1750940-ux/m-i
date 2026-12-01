import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiLayDanhSachDeThi = async (thamSo = {}) => {
  return mayKhachAxios.get('/exams', { params: thamSo });
};
/*
 * [GHI CHÚ HÀM]: goiLayDanhSachDeThi
 * - Chức năng: Gọi GET /api/exams lấy danh sách kỳ thi có lọc môn học, trạng thái thời gian (đang mở/sắp mở/đã đóng), tìm kiếm và phân trang server.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET Query Params.
 */

export const goiTraCuuDeThiTheoMa = async (maDe) => {
  return mayKhachAxios.get(`/exams/code/${encodeURIComponent(maDe.trim())}`);
};
/*
 * [GHI CHÚ HÀM]: goiTraCuuDeThiTheoMa
 * - Chức năng: Tra cứu thông tin đề thi theo mã đề nhập từ thí sinh (encodeURIComponent đảm bảo an toàn URL).
 * - Kiến thức áp dụng: encodeURIComponent, ES6 Template String, Async/Await.
 */

export const goiLayChiTietDeThi = async (id) => {
  return mayKhachAxios.get(`/exams/${id}`);
};
/*
 * [GHI CHÚ HÀM]: goiLayChiTietDeThi
 * - Chức năng: Lấy chi tiết một đề thi theo ID (dùng khi Giảng viên chỉnh sửa đề thi).
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET.
 */

export const goiTaoDeThi = async (duLieu) => {
  return mayKhachAxios.post('/exams', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiTaoDeThi
 * - Chức năng: Gọi POST /api/exams tạo đề thi mới theo chế độ chọn tay hoặc bốc ngẫu nhiên theo cơ cấu độ khó.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiCapNhatDeThi = async (id, duLieu) => {
  return mayKhachAxios.put(`/exams/${id}`, duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiCapNhatDeThi
 * - Chức năng: Gọi PUT /api/exams/:id cập nhật cấu hình, thời gian mở/đóng hoặc danh sách câu hỏi đề thi.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios PUT.
 */

export const goiXoaDeThi = async (id, xoaCaLuotThi = false) => {
  return mayKhachAxios.delete(`/exams/${id}`, {
    params: xoaCaLuotThi ? { xoaCaLuotThi: 'true' } : {},
  });
};
/*
 * [GHI CHÚ HÀM]: goiXoaDeThi
 * - Chức năng: Gọi DELETE /api/exams/:id để xóa đề thi (hỗ trợ cờ xóa kèm lịch sử thi khi người dùng xác nhận).
 * - Kiến thức áp dụng: HTTP DELETE kèm Query Params, ES6 Async/Await.
 */
