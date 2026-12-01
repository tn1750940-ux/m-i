import { NguoiDung } from '../mo_hinh/NguoiDung_ModelDB.js';
import { taoMaTokenTruyCap } from '../xu_ly_logic/TaoMaTokenJWT_Logic.js';
import { LoiUngDung, bocBatLoiAsync } from '../xu_ly_logic/LoiUngDung_Logic.js';

export const dangKyTaiKhoan = bocBatLoiAsync(async (req, res) => {
  const { hoTen, email, matKhau, maSo = '' } = req.body;
  const emailChuan = email.trim().toLowerCase();

  const daTonTai = await NguoiDung.findOne({ email: emailChuan });
  if (daTonTai) {
    throw new LoiUngDung('Email này đã được đăng ký tài khoản', 409, 'EMAIL_DA_TON_TAI');
  }

  // Đăng ký công khai luôn mặc định vai trò Thí sinh để tránh leo thang đặc quyền
  const nguoiDungMoi = await NguoiDung.create({
    hoTen: hoTen.trim(),
    email: emailChuan,
    matKhau,
    maSo: maSo.trim().toUpperCase(),
    vaiTro: 'thi_sinh',
    trangThai: 'hoat_dong',
  });

  const maToken = taoMaTokenTruyCap(nguoiDungMoi);

  return res.status(201).json({
    thanhCong: true,
    thongBao: 'Đăng ký tài khoản thành công',
    duLieu: {
      maToken,
      nguoiDung: nguoiDungMoi.xuatThongTinCongKhai(),
    },
  });
});
/*
 * [GHI CHÚ HÀM]: dangKyTaiKhoan
 * - Chức năng: Xử lý POST /api/auth/register — kiểm tra trùng email, tạo tài khoản Thí sinh mới (mật khẩu tự băm bằng bcrypt qua pre-save hook) và cấp phát JWT.
 * - Kiến thức áp dụng: ES6 Async/Await, Destructuring, Mongoose findOne/create, chống leo thang đặc quyền (Privilege Escalation), HTTP 201 Created & 409 Conflict.
 */

export const dangNhapTaiKhoan = bocBatLoiAsync(async (req, res) => {
  const { email, matKhau } = req.body;
  const emailChuan = email.trim().toLowerCase();

  const nguoiDung = await NguoiDung.findOne({ email: emailChuan }).select('+matKhau');
  if (!nguoiDung) {
    throw new LoiUngDung('Email hoặc mật khẩu không chính xác', 401, 'SAI_THONG_TIN_DANG_NHAP');
  }

  const khopMatKhau = await nguoiDung.kiemTraMatKhau(matKhau);
  if (!khopMatKhau) {
    throw new LoiUngDung('Email hoặc mật khẩu không chính xác', 401, 'SAI_THONG_TIN_DANG_NHAP');
  }

  if (nguoiDung.trangThai === 'bi_khoa') {
    throw new LoiUngDung(
      'Tài khoản của bạn đang bị khóa. Vui lòng liên hệ quản trị viên',
      403,
      'TAI_KHOAN_BI_KHOA'
    );
  }

  const maToken = taoMaTokenTruyCap(nguoiDung);

  return res.status(200).json({
    thanhCong: true,
    thongBao: 'Đăng nhập thành công',
    duLieu: {
      maToken,
      nguoiDung: nguoiDung.xuatThongTinCongKhai(),
    },
  });
});
/*
 * [GHI CHÚ HÀM]: dangNhapTaiKhoan
 * - Chức năng: Xử lý POST /api/auth/login — đối chiếu mật khẩu bằng bcrypt, kiểm tra trạng thái khóa tài khoản và trả về JWT kèm thông tin công khai.
 * - Kiến thức áp dụng: Mongoose .select('+matKhau'), bcrypt.compare, JWT Signing, HTTP 200/401/403, Async/Await.
 */

export const layThongTinCaNhan = bocBatLoiAsync(async (req, res) => {
  return res.status(200).json({
    thanhCong: true,
    duLieu: req.nguoiDung.xuatThongTinCongKhai(),
  });
});
/*
 * [GHI CHÚ HÀM]: layThongTinCaNhan
 * - Chức năng: Xử lý GET /api/auth/me — trả về thông tin người dùng hiện đang đăng nhập từ JWT đã xác thực.
 * - Kiến thức áp dụng: Protected Route Express, req.nguoiDung gắn bởi middleware JWT, HTTP 200 OK.
 */

export const capNhatHoSoCaNhan = bocBatLoiAsync(async (req, res) => {
  const { hoTen, maSo, anhDaiDien } = req.body || {};

  if (hoTen !== undefined && (typeof hoTen !== 'string' || hoTen.trim().length < 2)) {
    throw new LoiUngDung('Họ và tên phải có ít nhất 2 ký tự', 400, 'DU_LIEU_KHONG_HOP_LE');
  }

  const duLieuCapNhat = {};
  if (hoTen !== undefined) duLieuCapNhat.hoTen = hoTen.trim();
  if (maSo !== undefined) duLieuCapNhat.maSo = String(maSo).trim().toUpperCase();
  if (anhDaiDien !== undefined) duLieuCapNhat.anhDaiDien = String(anhDaiDien).trim();

  const nguoiDungSauCapNhat = await NguoiDung.findByIdAndUpdate(
    req.nguoiDung._id,
    duLieuCapNhat,
    { new: true, runValidators: true }
  );

  return res.status(200).json({
    thanhCong: true,
    thongBao: 'Cập nhật hồ sơ cá nhân thành công',
    duLieu: nguoiDungSauCapNhat.xuatThongTinCongKhai(),
  });
});
/*
 * [GHI CHÚ HÀM]: capNhatHoSoCaNhan
 * - Chức năng: Cho phép người dùng tự cập nhật họ tên, mã số và ảnh đại diện nhưng không cho tự ý thay đổi vai trò hay trạng thái tài khoản.
 * - Kiến thức áp dụng: Mongoose findByIdAndUpdate ({ new: true, runValidators: true }), Whitelist field assignment chống Mass Assignment.
 */

export const doiMatKhauCaNhan = bocBatLoiAsync(async (req, res) => {
  const { matKhauCu, matKhauMoi } = req.body || {};

  if (!matKhauCu || !matKhauMoi || typeof matKhauMoi !== 'string' || matKhauMoi.length < 6) {
    throw new LoiUngDung(
      'Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới tối thiểu 6 ký tự',
      400,
      'DU_LIEU_KHONG_HOP_LE'
    );
  }

  const nguoiDung = await NguoiDung.findById(req.nguoiDung._id).select('+matKhau');
  const khopCu = await nguoiDung.kiemTraMatKhau(matKhauCu);
  if (!khopCu) {
    throw new LoiUngDung('Mật khẩu hiện tại không đúng', 400, 'MAT_KHAU_CU_SAI');
  }

  nguoiDung.matKhau = matKhauMoi;
  await nguoiDung.save();

  return res.status(200).json({
    thanhCong: true,
    thongBao: 'Đổi mật khẩu thành công',
  });
});
/*
 * [GHI CHÚ HÀM]: doiMatKhauCaNhan
 * - Chức năng: Xác minh mật khẩu cũ bằng bcrypt rồi lưu mật khẩu mới (kích hoạt pre-save hook băm lại mật khẩu).
 * - Kiến thức áp dụng: Mongoose document.save() kích hoạt pre-save bcrypt hook, Async/Await, HTTP 200/400.
 */
