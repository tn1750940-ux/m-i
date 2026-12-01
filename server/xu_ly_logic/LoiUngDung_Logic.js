export class LoiUngDung extends Error {
  constructor(thongBao, maTrangThai = 500, maLoi = 'LOI_HE_THONG', chiTietLoi = null) {
    super(thongBao);
    this.name = 'LoiUngDung';
    this.maTrangThai = maTrangThai;
    this.maLoi = maLoi;
    this.chiTietLoi = chiTietLoi;
    this.laLoiNghiepVu = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
/*
 * [GHI CHÚ HÀM]: LoiUngDung (constructor)
 * - Chức năng: Lớp lỗi nghiệp vụ tùy chỉnh chứa mã trạng thái HTTP (400, 401, 403, 404, 409...), mã lỗi chuẩn hóa và chi tiết lỗi validation để middleware xử lý tập trung.
 * - Kiến thức áp dụng: ES6 Class Inheritance (extends Error), Default Parameters, Error.captureStackTrace, kiến trúc xử lý lỗi tập trung trong Express.
 */

export const bocBatLoiAsync = (hamDieuKhien) => (req, res, next) => {
  Promise.resolve(hamDieuKhien(req, res, next)).catch(next);
};
/*
 * [GHI CHÚ HÀM]: bocBatLoiAsync
 * - Chức năng: Higher-Order Function bọc mọi hàm controller async để tự động chuyển tiếp lỗi (Promise rejection) sang Express error middleware mà không cần lặp lại try/catch.
 * - Kiến thức áp dụng: ES6 Higher-Order Arrow Function, Promise.resolve().catch(next), mẫu thiết kế Express Async Handler.
 */
