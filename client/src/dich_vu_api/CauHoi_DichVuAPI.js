import { mayKhachAxios } from './MayKhachAxios_API.js';

export const goiLayDanhSachCauHoi = async (thamSo = {}) => {
  return mayKhachAxios.get('/questions', { params: thamSo });
};
/*
 * [GHI CHÚ HÀM]: goiLayDanhSachCauHoi
 * - Chức năng: Gọi GET /api/questions (Giảng viên/Admin) lấy danh sách câu hỏi có lọc môn, độ khó, loại câu và phân trang server.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios GET Query Params.
 */

export const goiThongKeDoKhoTheoMon = async (monHocId) => {
  return mayKhachAxios.get(`/questions/summary/${monHocId}`);
};
/*
 * [GHI CHÚ HÀM]: goiThongKeDoKhoTheoMon
 * - Chức năng: Gọi GET /api/questions/summary/:monHocId lấy số lượng câu Dễ/Trung bình/Khó sẵn có của một môn học để hỗ trợ tạo đề bốc ngẫu nhiên.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios GET.
 */

export const goiTaoCauHoi = async (duLieu) => {
  return mayKhachAxios.post('/questions', duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiTaoCauHoi
 * - Chức năng: Gọi POST /api/questions thêm mới câu hỏi vào ngân hàng.
 * - Kiến thức áp dụng: ES6 Async/Await, Axios POST.
 */

export const goiCapNhatCauHoi = async (id, duLieu) => {
  return mayKhachAxios.put(`/questions/${id}`, duLieu);
};
/*
 * [GHI CHÚ HÀM]: goiCapNhatCauHoi
 * - Chức năng: Gọi PUT /api/questions/:id cập nhật câu hỏi theo ID.
 * - Kiến thức áp dụng: ES6 Template String, Async/Await, Axios PUT.
 */

export const goiXoaCauHoi = async (id) => {
  return mayKhachAxios.delete(`/questions/${id}`);
};
/*
 * [GHI CHÚ HÀM]: goiXoaCauHoi
 * - Chức năng: Gọi DELETE /api/questions/:id xóa câu hỏi khỏi ngân hàng.
 * - Kiến thức áp dụng: HTTP DELETE, ES6 Async/Await.
 */

export const goiNhapCauHoiExcel = async (monHocId, tepTin) => {
  const bieuMauDuLieu = new FormData();
  bieuMauDuLieu.append('monHoc', monHocId);
  bieuMauDuLieu.append('tepCauHoi', tepTin);

  return mayKhachAxios.post('/questions/import', bieuMauDuLieu, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
/*
 * [GHI CHÚ HÀM]: goiNhapCauHoiExcel
 * - Chức năng: Tải tệp Excel (.xlsx/.xls) hoặc CSV lên POST /api/questions/import để nhập hàng loạt câu hỏi cho môn học đã chọn.
 * - Kiến thức áp dụng: FormData API, multipart/form-data upload với Axios, ES6 Async/Await.
 */

export const goiTaiTepMauExcel = async () => {
  const duLieuBlob = await mayKhachAxios.get('/questions/template', {
    responseType: 'blob',
  });
  const duongDanTam = window.URL.createObjectURL(new Blob([duLieuBlob]));
  const theTaiXuong = document.createElement('a');
  theTaiXuong.href = duongDanTam;
  theTaiXuong.setAttribute('download', 'Mau_Nhap_Cau_Hoi_Trac_Nghiem.xlsx');
  document.body.appendChild(theTaiXuong);
  theTaiXuong.click();
  theTaiXuong.remove();
  window.URL.revokeObjectURL(duongDanTam);
};
/*
 * [GHI CHÚ HÀM]: goiTaiTepMauExcel
 * - Chức năng: Tải tệp Excel mẫu nhị phân từ server xuống máy người dùng và thu hồi URL tạm bằng revokeObjectURL để tránh rò rỉ bộ nhớ.
 * - Kiến thức áp dụng: Axios responseType: 'blob', URL.createObjectURL & URL.revokeObjectURL cleanup, DOM download trigger.
 */
