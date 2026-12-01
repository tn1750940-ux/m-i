import { NguoiDung } from '../mo_hinh/NguoiDung_ModelDB.js';
import { DeThi } from '../mo_hinh/DeThi_ModelDB.js';
import { LuotThi } from '../mo_hinh/LuotThi_ModelDB.js';
import { LoiUngDung, bocBatLoiAsync } from '../xu_ly_logic/LoiUngDung_Logic.js';

export const layDanhSachNguoiDung = bocBatLoiAsync(async (req, res) => {
  const {
    tuKhoa = '',
    vaiTro = '',
    trangThai = '',
    trang = 1,
    gioiHan = 10,
    sapXepTheo = 'createdAt',
    thuTu = 'desc',
  } = req.query;

  const boLoc = {};
  if (tuKhoa.trim()) {
    const bieuThucTim = { $regex: tuKhoa.trim(), $options: 'i' };
    boLoc.$or = [{ hoTen: bieuThucTim }, { email: bieuThucTim }, { maSo: bieuThucTim }];
  }
  if (vaiTro && ['thi_sinh', 'giang_vien', 'admin'].includes(vaiTro)) {
    boLoc.vaiTro = vaiTro;
  }
  if (trangThai && ['hoat_dong', 'bi_khoa'].includes(trangThai)) {
    boLoc.trangThai = trangThai;
  }

  const soTrang = Math.max(1, Number(trang) || 1);
  const soBanGhiMoiTrang = Math.min(100, Math.max(1, Number(gioiHan) || 10));
  const boQua = (soTrang - 1) * soBanGhiMoiTrang;

  const cacTruongSapXepHopLe = ['createdAt', 'hoTen', 'email', 'vaiTro', 'trangThai'];
  const truongSapXep = cacTruongSapXepHopLe.includes(sapXepTheo) ? sapXepTheo : 'createdAt';
  const chieuSapXep = thuTu === 'asc' ? 1 : -1;

  const [danhSach, tongBanGhi] = await Promise.all([
    NguoiDung.find(boLoc)
      .select('-matKhau')
      .sort({ [truongSapXep]: chieuSapXep })
      .skip(boQua)
      .limit(soBanGhiMoiTrang),
    NguoiDung.countDocuments(boLoc),
  ]);

  return res.status(200).json({
    thanhCong: true,
    duLieu: {
      danhSach,
      phanTrang: {
        trangHienTai: soTrang,
        gioiHan: soBanGhiMoiTrang,
        tongBanGhi,
        tongSoTrang: Math.ceil(tongBanGhi / soBanGhiMoiTrang) || 1,
      },
    },
  });
});
/*
 * [GHI CHÚ HÀM]: layDanhSachNguoiDung
 * - Chức năng: API dành cho Admin lấy danh sách tài khoản có tìm kiếm theo họ tên/email/mã số, lọc theo vai trò/trạng thái, sắp xếp và phân trang trên server.
 * - Kiến thức áp dụng: MongoDB $regex & $or, Mongoose skip/limit/sort, Promise.all chạy song song truy vấn và đếm tổng, ES6 Destructuring query params.
 */

export const taoNguoiDungMoi = bocBatLoiAsync(async (req, res) => {
  const { hoTen, email, matKhau, vaiTro = 'thi_sinh', maSo = '', trangThai = 'hoat_dong' } = req.body;
  const emailChuan = email.trim().toLowerCase();

  const daTonTai = await NguoiDung.findOne({ email: emailChuan });
  if (daTonTai) {
    throw new LoiUngDung('Email này đã tồn tại trong hệ thống', 409, 'EMAIL_DA_TON_TAI');
  }

  const nguoiDung = await NguoiDung.create({
    hoTen: hoTen.trim(),
    email: emailChuan,
    matKhau,
    vaiTro,
    maSo: maSo.trim().toUpperCase(),
    trangThai: ['hoat_dong', 'bi_khoa'].includes(trangThai) ? trangThai : 'hoat_dong',
  });

  return res.status(201).json({
    thanhCong: true,
    thongBao: 'Tạo tài khoản người dùng thành công',
    duLieu: nguoiDung.xuatThongTinCongKhai(),
  });
});
/*
 * [GHI CHÚ HÀM]: taoNguoiDungMoi
 * - Chức năng: Cho phép Admin tạo tài khoản mới với đầy đủ tùy chọn vai trò (Thí sinh, Giảng viên, Admin) và trạng thái.
 * - Kiến thức áp dụng: Express Controller, Mongoose create() kích hoạt mã hóa mật khẩu bcrypt, HTTP 201/409.
 */

export const capNhatNguoiDung = bocBatLoiAsync(async (req, res) => {
  const { id } = req.params;
  const { hoTen, email, vaiTro, maSo, trangThai, matKhau } = req.body || {};

  const nguoiDung = await NguoiDung.findById(id).select('+matKhau');
  if (!nguoiDung) {
    throw new LoiUngDung('Không tìm thấy tài khoản người dùng', 404, 'KHONG_TIM_THAY_NGUOI_DUNG');
  }

  const laChinhMinh = nguoiDung._id.toString() === req.nguoiDung._id.toString();
  if (laChinhMinh && vaiTro && vaiTro !== 'admin') {
    throw new LoiUngDung(
      'Bạn không thể tự hạ quyền Admin của chính mình',
      400,
      'KHONG_THE_TU_HA_QUYEN'
    );
  }
  if (laChinhMinh && trangThai === 'bi_khoa') {
    throw new LoiUngDung(
      'Bạn không thể tự khóa tài khoản của chính mình',
      400,
      'KHONG_THE_TU_KHOA'
    );
  }

  if (email !== undefined) {
    const emailChuan = String(email).trim().toLowerCase();
    const trungEmail = await NguoiDung.findOne({ email: emailChuan, _id: { $ne: id } });
    if (trungEmail) {
      throw new LoiUngDung('Email mới đã được sử dụng bởi tài khoản khác', 409, 'EMAIL_DA_TON_TAI');
    }
    nguoiDung.email = emailChuan;
  }

  if (hoTen !== undefined) nguoiDung.hoTen = String(hoTen).trim();
  if (maSo !== undefined) nguoiDung.maSo = String(maSo).trim().toUpperCase();
  if (vaiTro !== undefined && ['thi_sinh', 'giang_vien', 'admin'].includes(vaiTro)) {
    nguoiDung.vaiTro = vaiTro;
  }
  if (trangThai !== undefined && ['hoat_dong', 'bi_khoa'].includes(trangThai)) {
    nguoiDung.trangThai = trangThai;
  }
  if (matKhau && typeof matKhau === 'string' && matKhau.trim().length >= 6) {
    nguoiDung.matKhau = matKhau.trim();
  }

  await nguoiDung.save();

  return res.status(200).json({
    thanhCong: true,
    thongBao: 'Cập nhật thông tin tài khoản thành công',
    duLieu: nguoiDung.xuatThongTinCongKhai(),
  });
});
/*
 * [GHI CHÚ HÀM]: capNhatNguoiDung
 * - Chức năng: Cho phép Admin cập nhật thông tin, phân vai trò, đổi trạng thái hoặc đặt lại mật khẩu tài khoản; có chốt chặn không cho tự khóa/tự hạ quyền Admin.
 * - Kiến thức áp dụng: MongoDB $ne kiểm tra trùng email ngoại trừ bản thân, Mongoose save() kích hoạt bcrypt khi đặt lại mật khẩu, HTTP 200/400/404/409.
 */

export const chuyenTrangThaiKhoaTaiKhoan = bocBatLoiAsync(async (req, res) => {
  const { id } = req.params;
  const { trangThai } = req.body || {};

  if (id === req.nguoiDung._id.toString()) {
    throw new LoiUngDung('Không thể tự khóa tài khoản quản trị đang đăng nhập', 400, 'KHONG_THE_TU_KHOA');
  }

  const nguoiDung = await NguoiDung.findById(id);
  if (!nguoiDung) {
    throw new LoiUngDung('Không tìm thấy tài khoản người dùng', 404, 'KHONG_TIM_THAY_NGUOI_DUNG');
  }

  const trangThaiMoi =
    trangThai && ['hoat_dong', 'bi_khoa'].includes(trangThai)
      ? trangThai
      : nguoiDung.trangThai === 'hoat_dong'
        ? 'bi_khoa'
        : 'hoat_dong';

  nguoiDung.trangThai = trangThaiMoi;
  await nguoiDung.save();

  return res.status(200).json({
    thanhCong: true,
    thongBao:
      trangThaiMoi === 'bi_khoa' ? 'Đã khóa tài khoản thành công' : 'Đã mở khóa tài khoản thành công',
    duLieu: nguoiDung.xuatThongTinCongKhai(),
  });
});
/*
 * [GHI CHÚ HÀM]: chuyenTrangThaiKhoaTaiKhoan
 * - Chức năng: Xử lý PATCH /api/users/:id/status để Admin nhanh chóng khóa hoặc mở khóa một tài khoản người dùng.
 * - Kiến thức áp dụng: HTTP PATCH cập nhật cục bộ tài nguyên, Mongoose save(), bảo vệ nghiệp vụ tự khóa tài khoản.
 */

export const xoaNguoiDung = bocBatLoiAsync(async (req, res) => {
  const { id } = req.params;

  if (id === req.nguoiDung._id.toString()) {
    throw new LoiUngDung('Không thể tự xóa tài khoản quản trị đang sử dụng', 400, 'KHONG_THE_TU_XOA');
  }

  const nguoiDung = await NguoiDung.findById(id);
  if (!nguoiDung) {
    throw new LoiUngDung('Không tìm thấy tài khoản để xóa', 404, 'KHONG_TIM_THAY_NGUOI_DUNG');
  }

  const [soDeThiDaTao, soLuotDaThi] = await Promise.all([
    DeThi.countDocuments({ nguoiTao: id }),
    LuotThi.countDocuments({ thiSinh: id }),
  ]);

  if (soDeThiDaTao > 0 || soLuotDaThi > 0) {
    throw new LoiUngDung(
      `Tài khoản đang có dữ liệu liên quan (${soDeThiDaTao} đề thi, ${soLuotDaThi} lượt thi). Hãy khóa tài khoản thay vì xóa vĩnh viễn để bảo toàn lịch sử thi.`,
      409,
      'TAI_KHOAN_CO_DU_LIEU_LIEN_QUAN'
    );
  }

  await NguoiDung.findByIdAndDelete(id);

  return res.status(200).json({
    thanhCong: true,
    thongBao: 'Đã xóa tài khoản người dùng thành công',
  });
});
/*
 * [GHI CHÚ HÀM]: xoaNguoiDung
 * - Chức năng: Xóa tài khoản người dùng sau khi kiểm tra toàn vẹn tham chiếu (không xóa tài khoản đã có đề thi hoặc lịch sử lượt thi, gợi ý khóa tài khoản thay thế).
 * - Kiến thức áp dụng: Toàn vẹn tham chiếu dữ liệu NoSQL (Referential Integrity Check), Promise.all, HTTP 200/400/404/409.
 */
