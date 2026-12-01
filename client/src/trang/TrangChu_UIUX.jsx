import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  KeyRound,
  BookOpen,
  Users,
  FileCheck2,
  Award,
  ShieldCheck,
  Clock,
  BarChart3,
  Shuffle,
  FileSpreadsheet,
  GraduationCap,
  Briefcase,
  Settings2,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useXacThuc } from '../ngu_canh/XacThuc_Context.jsx';
import { useGoiDuLieu } from '../moc_tuy_chinh/useGoiDuLieu_Hook.js';
import { goiLayDanhSachMonHoc } from '../dich_vu_api/MonHoc_DichVuAPI.js';
import { goiLayDanhSachDeThi } from '../dich_vu_api/DeThi_DichVuAPI.js';
import { goiBatDauHoacTiepTucThi } from '../dich_vu_api/LuotThi_DichVuAPI.js';
import { goiLayTongQuanHeThong } from '../dich_vu_api/ThongKe_DichVuAPI.js';
import { layThongBaoLoiAPI } from '../tien_ich/DinhDangDuLieu_Logic.js';
import { ThanhMonHocNhanh } from '../thanh_phan/ThanhMonHocNhanh_UIUX.jsx';
import { TieuDePhanMuc } from '../thanh_phan/TieuDePhanMuc_UIUX.jsx';
import { TheDeThi } from '../thanh_phan/TheDeThi_UIUX.jsx';
import { NutBam } from '../thanh_phan/NutBam_UIUX.jsx';
import { ThongBaoLoi } from '../thanh_phan/ThongBaoLoi_UIUX.jsx';
import { TaiDuLieuCho } from '../thanh_phan/TaiDuLieuCho_UIUX.jsx';

const DANH_SACH_TINH_NANG_COT_LOI = [
  {
    ma: 'tron-de',
    tieuDe: 'TRỘN ĐỀ & ĐÁP ÁN TỰ ĐỘNG',
    mauNen: 'from-[#0088e8] to-[#005bb5]',
    BieuTuong: Shuffle,
    diemNoiBat: [
      'Xáo trộn thứ tự câu & đáp án riêng cho từng thí sinh',
      'Lưu bản chụp vào MongoDB: F5 không đổi đề',
      'Thuật toán Fisher-Yates phân bố đều O(n)',
    ],
    duongDan: '/ky-thi',
  },
  {
    ma: 'dong-ho',
    tieuDe: 'ĐỒNG HỒ CHUẨN MÁY CHỦ',
    mauNen: 'from-[#247ba0] to-[#13547a]',
    BieuTuong: Clock,
    diemNoiBat: [
      'Tính giờ từ mốc bắt đầu lưu trên Server',
      'Tải lại trang F5 tuyệt đối không reset giờ',
      'Tự động nộp bài khi hết thời gian làm bài',
    ],
    duongDan: '/ky-thi',
  },
  {
    ma: 'giam-sat',
    tieuDe: 'GIÁM SÁT & BẢO MẬT PHÒNG THI',
    mauNen: 'from-[#0b3866] to-[#082647]',
    BieuTuong: ShieldCheck,
    diemNoiBat: [
      'Tuyệt đối không gửi đáp án đúng trước khi nộp',
      'Cảnh báo & ghi nhận số lần rời tab trình duyệt',
      'Từ chối bài nộp trễ hoặc ngoài khung giờ mở đề',
    ],
    duongDan: '/ky-thi',
  },
  {
    ma: 'excel',
    tieuDe: 'NHẬP CÂU HỎI EXCEL / CSV',
    mauNen: 'from-[#006bb3] to-[#004fad]',
    BieuTuong: FileSpreadsheet,
    diemNoiBat: [
      'Tải tệp mẫu .xlsx chuẩn cột chỉ với 1 chạm',
      'Hỗ trợ câu 1 đáp án và nhiều đáp án đúng',
      'Báo lỗi kiểm tra dữ liệu chi tiết từng dòng',
    ],
    duongDan: '/giang-vien/cau-hoi',
  },
  {
    ma: 'tao-de',
    tieuDe: 'SINH ĐỀ THEO MA TRẬN ĐỘ KHÓ',
    mauNen: 'from-[#16669c] to-[#0b3d69]',
    BieuTuong: FileCheck2,
    diemNoiBat: [
      'Hỗ trợ 2 chế độ: chọn tay hoặc bốc ngẫu nhiên',
      'Bốc tự động N câu Dễ / Trung bình / Khó ($sample)',
      'Đặt lịch mở/đóng, số lượt thi và mốc điểm đạt',
    ],
    duongDan: '/giang-vien/de-thi',
  },
  {
    ma: 'pho-diem',
    tieuDe: 'PHỔ ĐIỂM AGGREGATION PIPELINE',
    mauNen: 'from-[#0077c2] to-[#004c8c]',
    BieuTuong: BarChart3,
    diemNoiBat: [
      'Tính điểm TB, tỷ lệ đạt và 7 khoảng phổ điểm',
      'Biểu đồ cột Recharts trực quan, tương tác mượt',
      'Bảng xếp hạng sắp xếp & phân trang trên server',
    ],
    duongDan: '/giang-vien/de-thi',
  },
];

const DANH_SACH_VAI_TRO = [
  {
    ma: 'thi_sinh',
    ten: 'THÍ SINH',
    phuDe: 'Trải nghiệm làm bài mượt mà, lưu nháp an toàn',
    BieuTuong: GraduationCap,
    mauIcon: 'bg-sky-100 text-[#004fad] dark:bg-sky-950/70 dark:text-sky-300',
    quyenLoi: [
      'Tra cứu kỳ thi theo môn học hoặc vào nhanh bằng mã đề',
      'Bảng điều hướng câu hỏi trực quan (đã làm / chưa làm / xem lại)',
      'Lưu nháp tự động Redux + localStorage không mất câu khi F5',
      'Xem điểm tức thời, giải thích chi tiết và lịch sử các lần thi',
    ],
    duongDan: '/ky-thi',
  },
  {
    ma: 'giang_vien',
    ten: 'GIẢNG VIÊN',
    phuDe: 'Soạn ngân hàng câu hỏi & phân tích phổ điểm',
    BieuTuong: Briefcase,
    mauIcon: 'bg-amber-100 text-[#d97706] dark:bg-amber-950/70 dark:text-amber-300',
    quyenLoi: [
      'Quản lý ngân hàng câu hỏi theo môn học và 3 mức độ khó',
      'Nhập hàng loạt câu hỏi từ Excel/CSV chỉ trong vài giây',
      'Tạo đề thi chọn thủ công hoặc bốc ngẫu nhiên theo ma trận',
      'Xem biểu đồ phổ điểm, tỷ lệ đạt và số lần rời tab từng thí sinh',
    ],
    duongDan: '/giang-vien/de-thi',
  },
  {
    ma: 'admin',
    ten: 'QUẢN TRỊ VIÊN',
    phuDe: 'Điều phối toàn hệ thống & phân quyền chặt chẽ',
    BieuTuong: Settings2,
    mauIcon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
    quyenLoi: [
      'Quản lý tài khoản, phân vai trò và đặt lại mật khẩu người dùng',
      'Khóa / mở khóa tài khoản tức thời, kiểm soát an ninh API',
      'Quản trị danh mục môn học gắn kết ngân hàng câu hỏi & đề thi',
      'Giám sát tổng quan chỉ số hoạt động toàn nền tảng',
    ],
    duongDan: '/admin/nguoi-dung',
  },
];

const HUONG_DAN_TAI_KHOAN = [
  {
    vaiTro: 'TÀI KHOẢN THÍ SINH',
    email: 'thisinh@ptit.edu.vn',
    matKhau: '123456',
    moTa: 'Đăng nhập để vào thi bằng mã LTW2026 hoặc CSDL2026, kiểm thử đồng hồ server, F5 giữ bài và xem lịch sử thi.',
    BieuTuong: GraduationCap,
  },
  {
    vaiTro: 'TÀI KHOẢN GIẢNG VIÊN',
    email: 'giangvien@ptit.edu.vn',
    matKhau: '123456',
    moTa: 'Soạn câu hỏi, thử tải tệp mẫu & nhập Excel/CSV, tạo đề thi bốc ngẫu nhiên và xem biểu đồ phổ điểm Recharts.',
    BieuTuong: Briefcase,
  },
  {
    vaiTro: 'TÀI KHOẢN QUẢN TRỊ',
    email: 'admin@ptit.edu.vn',
    matKhau: '123456',
    moTa: 'Quản lý danh sách người dùng, khóa/mở khóa tài khoản, phân quyền vai trò và quản trị danh mục môn học.',
    BieuTuong: Settings2,
  },
];

export const TrangChu = () => {
  const { nguoiDung, daDangNhap } = useXacThuc();
  const dieuHuong = useNavigate();

  const [monHocDangLoc, setMonHocDangLoc] = useState('');
  const [maDeNhap, setMaDeNhap] = useState('');
  const [dangVaoBangMa, setDangVaoBangMa] = useState(false);
  const [dangVaoThiId, setDangVaoThiId] = useState(null);
  const [loiVaoThi, setLoiVaoThi] = useState('');

  const laQuanLy = daDangNhap && ['giang_vien', 'admin'].includes(nguoiDung?.vaiTro);

  const goiMonHoc = useCallback(() => goiLayDanhSachMonHoc({ gioiHan: 50 }), []);
  const { duLieu: phanHoiMon } = useGoiDuLieu(goiMonHoc, []);
  const danhSachMon = phanHoiMon?.duLieu?.danhSach || [];

  const goiDeDangMo = useCallback(
    () =>
      goiLayDanhSachDeThi({
        trangThai: 'dang_mo',
        monHoc: monHocDangLoc,
        gioiHan: 6,
      }),
    [monHocDangLoc]
  );
  const { duLieu: phanHoiDe, dangTai: dangTaiDe } = useGoiDuLieu(goiDeDangMo, [
    monHocDangLoc,
    nguoiDung?._id,
  ]);

  const goiTongQuan = useCallback(() => goiLayTongQuanHeThong(), []);
  const { duLieu: phanHoiTongQuan } = useGoiDuLieu(goiTongQuan, [laQuanLy], {
    tuDongGoi: laQuanLy,
  });

  const danhSachDeDangMo = phanHoiDe?.duLieu?.danhSach || [];
  const tongQuan = phanHoiTongQuan?.duLieu;

  const xuLyVaoThiBangMa = async (suKien) => {
    suKien.preventDefault();
    setLoiVaoThi('');
    const maChuan = maDeNhap.trim().toUpperCase();
    if (!maChuan) {
      setLoiVaoThi('Vui lòng nhập mã đề thi (ví dụ: LTW2026 hoặc CSDL2026)');
      return;
    }
    if (!daDangNhap) {
      dieuHuong('/dang-nhap');
      return;
    }
    if (nguoiDung?.vaiTro !== 'thi_sinh') {
      setLoiVaoThi('Chỉ tài khoản vai trò Thí sinh mới có thể vào làm bài thi.');
      return;
    }

    setDangVaoBangMa(true);
    try {
      const phanHoi = await goiBatDauHoacTiepTucThi({ maDe: maChuan });
      dieuHuong(`/lam-bai-thi/${phanHoi.duLieu.luotThiId}`);
    } catch (err) {
      setLoiVaoThi(layThongBaoLoiAPI(err));
    } finally {
      setDangVaoBangMa(false);
    }
  };

  const xuLyBatDauTuThe = async (deThi) => {
    setLoiVaoThi('');
    if (!daDangNhap) {
      dieuHuong('/dang-nhap');
      return;
    }
    if (deThi.luotDangLamId) {
      dieuHuong(`/lam-bai-thi/${deThi.luotDangLamId}`);
      return;
    }
    setDangVaoThiId(deThi._id);
    try {
      const phanHoi = await goiBatDauHoacTiepTucThi({ deThiId: deThi._id });
      dieuHuong(`/lam-bai-thi/${phanHoi.duLieu.luotThiId}`);
    } catch (err) {
      setLoiVaoThi(layThongBaoLoiAPI(err));
    } finally {
      setDangVaoThiId(null);
    }
  };

  const chiSoDaiVang = [
    {
      BieuTuong: BookOpen,
      soLieu: tongQuan ? tongQuan.tongMonHoc : danhSachMon.length || 4,
      nhan: 'Môn học chuẩn hóa',
    },
    {
      BieuTuong: FileCheck2,
      soLieu: tongQuan ? tongQuan.tongCauHoi : '36+',
      nhan: 'Câu hỏi ngân hàng',
    },
    {
      BieuTuong: Award,
      soLieu: tongQuan ? tongQuan.soDeThiDangMo : danhSachDeDangMo.length,
      nhan: 'Kỳ thi đang mở',
    },
    {
      BieuTuong: Users,
      soLieu: tongQuan ? tongQuan.tongLuotNop : '100%',
      nhan: tongQuan ? 'Lượt bài đã chấm' : 'Chấm điểm Server',
    },
  ];

  return (
    <div className="-mt-6 space-y-10">
      {/* Dải chọn nhanh môn học bám dính dưới Header (giống LMS360) */}
      <ThanhMonHocNhanh
        danhSachMonHoc={danhSachMon}
        monHocDangChon={monHocDangLoc}
        khiChonMonHoc={setMonHocDangLoc}
      />

      {/* PHẦN 1: HERO BANNER + CỔNG VÀO THI NHANH BẰNG MÃ ĐỀ */}
      <section
        aria-label="Giới thiệu và vào thi nhanh"
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#08345c] via-[#004fad] to-[#2f88b8] px-6 py-9 text-white shadow-lg sm:px-10 sm:py-12"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#7dc2f0]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-[#f4c758]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#f4c758] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              NỀN TẢNG THI TRẮC NGHIỆM TRỰC TUYẾN THẾ HỆ MỚI
            </span>
            <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-4xl">
              Tổ Chức Thi Trực Tuyến{' '}
              <span className="text-[#f4c758]">An Toàn, Nhanh Chóng &amp; Minh Bạch</span>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
              Trộn câu hỏi &amp; đáp án riêng cho từng thí sinh, đồng hồ đếm ngược chuẩn thời gian máy chủ,
              chống chuyển tab và thống kê phổ điểm trực quan bằng MongoDB Aggregation Pipeline.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/ky-thi"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f7941d] to-[#f59e0b] px-6 py-2.5 text-sm font-extrabold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Khám phá kỳ thi ngay
                <ArrowRight className="h-4 w-4" />
              </Link>
              {!daDangNhap && (
                <Link
                  to="/dang-nhap"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#08345c]"
                >
                  Đăng nhập tài khoản Demo
                </Link>
              )}
            </div>
          </div>

          {/* Khối nhập mã đề nổi khi di chuột */}
          <div className="rounded-2xl border border-white/25 bg-white/12 p-5 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#f4c758]/80 hover:bg-white/15 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4c758] text-[#08345c] shadow">
                <KeyRound className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  Vào thi nhanh bằng Mã đề
                </h2>
                <p className="text-[11px] text-sky-100">
                  Mã mở mẫu: <strong className="text-[#f4c758]">LTW2026</strong>,{' '}
                  <strong className="text-[#f4c758]">CSDL2026</strong>
                </p>
              </div>
            </div>

            <form onSubmit={xuLyVaoThiBangMa} className="mt-4 space-y-3">
              <div>
                <label htmlFor="ma-de-nhanh" className="sr-only">
                  Mã đề thi
                </label>
                <input
                  id="ma-de-nhanh"
                  type="text"
                  value={maDeNhap}
                  onChange={(e) => setMaDeNhap(e.target.value.toUpperCase())}
                  placeholder="Nhập mã đề (VD: LTW2026)..."
                  className="w-full rounded-full border-2 border-white/30 bg-white px-4 py-2.5 font-mono text-sm font-extrabold uppercase tracking-widest text-[#08345c] placeholder-slate-400 focus:border-[#f4c758] focus:outline-none"
                />
              </div>
              <NutBam
                loai="submit"
                bienThe="cam"
                vienThuoc
                lopBoSung="w-full"
                dangXuLy={dangVaoBangMa}
              >
                Vào phòng thi ngay
                <ChevronRight className="h-4 w-4" />
              </NutBam>
            </form>
          </div>
        </div>
      </section>

      <ThongBaoLoi noiDung={loiVaoThi} khiDong={() => setLoiVaoThi('')} />

      {/* PHẦN 2: KỲ THI ĐANG MỞ (CHIA KHU VỰC RÕ RÀNG VỚI THẺ NỔI LMS360) */}
      <section aria-label="Kỳ thi đang mở" className="khoi-phan-vung">
        <TieuDePhanMuc
          tieuDe="Kỳ thi đang mở thi"
          moTa={
            monHocDangLoc
              ? 'Đang lọc theo môn học bạn vừa chọn trên thanh môn học nhanh'
              : 'Chọn trực tiếp một kỳ thi đang mở hoặc lọc theo môn học ở thanh phía trên'
          }
          duongDanXemThem="/ky-thi"
          nhanXemThem="Xem tất cả kỳ thi"
        />

        {dangTaiDe ? (
          <TaiDuLieuCho thongDiep="Đang tải các kỳ thi đang mở..." />
        ) : danhSachDeDangMo.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c5d7e6] bg-[#f8fbfe] p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-400">
            Hiện chưa có kỳ thi đang mở nào khớp với bộ lọc hiện tại.
            {monHocDangLoc && (
              <button
                type="button"
                onClick={() => setMonHocDangLoc('')}
                className="ml-2 font-bold text-[#004fad] underline dark:text-sky-400"
              >
                Xem tất cả môn
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {danhSachDeDangMo.map((deThi) => (
              <TheDeThi
                key={deThi._id}
                deThi={deThi}
                vaiTro={nguoiDung?.vaiTro || ''}
                dangVaoThiId={dangVaoThiId}
                khiBatDauThi={xuLyBatDauTuThe}
                khiXemThongKe={(id) => dieuHuong(`/giang-vien/de-thi/${id}/thong-ke`)}
              />
            ))}
          </div>
        )}
      </section>

      {/* PHẦN 3: LƯỚI 6 TÍNH NĂNG CỐT LÕI (3×2 THẺ XANH NỔI LÊN KHI DI CHUỘT GIỐNG LMS360) */}
      <section aria-label="Tính năng nổi bật hệ thống" className="khoi-phan-vung">
        <TieuDePhanMuc
          tieuDe="Giải pháp thi trực tuyến toàn diện"
          moTa="Di chuột vào từng khối chức năng để khám phá các cơ chế kỹ thuật bảo mật và thống kê của hệ thống"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DANH_SACH_TINH_NANG_COT_LOI.map((tinhNang) => {
            const BieuTuong = tinhNang.BieuTuong;
            return (
              <article
                key={tinhNang.ma}
                className={`group flex flex-col justify-between rounded-2xl bg-gradient-to-br ${tinhNang.mauNen} p-5 text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#f4c758] ring-2 ring-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#004fad]">
                      <BieuTuong className="h-6 w-6" />
                    </span>
                    <h3 className="text-sm font-extrabold uppercase leading-snug tracking-wide">
                      {tinhNang.tieuDe}
                    </h3>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-sky-50/95">
                    {tinhNang.diemNoiBat.map((dong) => (
                      <li key={dong} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f4c758]" />
                        <span>{dong}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex justify-end">
                  <Link
                    to={tinhNang.duongDan}
                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#f7941d] to-[#f59e0b] px-4 py-1.5 text-xs font-extrabold text-white shadow transition-all duration-300 group-hover:translate-x-1 hover:brightness-110"
                  >
                    Trải nghiệm ngay
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PHẦN 4: DẢI CHỈ SỐ TỔNG QUAN MÀU VÀNG ẤM (#f4c758 — ĐIỂM NHẤN ĐẶC TRƯNG LMS360) */}
      <section aria-label="Chỉ số tổng quan hệ thống" className="space-y-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#d6e2ec] bg-white px-6 py-4 text-center shadow-theNhe dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-black uppercase tracking-wider text-[#004fad] dark:text-sky-400 sm:text-lg">
            HỆ THỐNG QUẢN LÝ &amp; THI TRẮC NGHIỆM TRỰC TUYẾN EXAMHUB
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Đồng bộ thời gian thực giữa React + Redux Toolkit và Node.js + MongoDB Aggregation Pipeline
          </p>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#f4c758] via-[#f8bf2c] to-[#f4c758] p-6 shadow-md dark:from-amber-500/90 dark:via-amber-400/90 dark:to-amber-500/90 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {chiSoDaiVang.map((muc) => {
              const BieuTuong = muc.BieuTuong;
              return (
                <div
                  key={muc.nhan}
                  className="group flex flex-col items-center rounded-2xl bg-white/85 px-4 py-5 text-center shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl dark:bg-slate-900/90 dark:hover:bg-slate-900"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#08345c] text-[#f4c758] shadow transition-transform duration-300 group-hover:scale-110">
                    <BieuTuong className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-2xl font-black text-[#08345c] dark:text-white sm:text-3xl">
                    {muc.soLieu}
                  </p>
                  <p className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                    {muc.nhan}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHẦN 5: PHÂN HỆ 3 VAI TRÒ TƯƠNG TÁC (DI CHUỘT NỔI & LẬT NỀN NAVY ĐẬM GIỐNG LMS360) */}
      <section aria-label="Phân hệ theo 3 vai trò" className="khoi-phan-vung">
        <TieuDePhanMuc
          tieuDe="Phân hệ chức năng theo 3 vai trò"
          moTa="Di chuột vào từng thẻ vai trò để xem chi tiết đầy đủ quyền hạn và tính năng"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {DANH_SACH_VAI_TRO.map((vai) => {
            const BieuTuong = vai.BieuTuong;
            return (
              <article
                key={vai.ma}
                className="group relative min-h-[290px] overflow-hidden rounded-2xl border border-[#d6e2ec] bg-white shadow-theNhe the-noi-len dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Mặt trước sạch thoáng */}
                <div className="flex h-full flex-col items-center justify-center p-7 text-center transition-opacity duration-300 group-hover:opacity-10">
                  <span
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl shadow-inner ${vai.mauIcon}`}
                  >
                    <BieuTuong className="h-10 w-10" />
                  </span>
                  <h3 className="mt-5 text-lg font-black tracking-wide text-[#08345c] dark:text-white">
                    {vai.ten}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {vai.phuDe}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 rounded-full bg-sky-50 px-3.5 py-1 text-[11px] font-bold text-[#004fad] dark:bg-slate-800 dark:text-sky-300">
                    Di chuột để xem quyền hạn →
                  </span>
                </div>

                {/* Lớp phủ xanh Navy đậm trượt lên mượt mà khi di chuột vào (hiệu ứng đặc trưng LMS360) */}
                <div className="absolute inset-0 flex translate-y-full flex-col justify-between bg-gradient-to-br from-[#08345c] to-[#004fad] p-6 text-white transition-transform duration-300 ease-out group-hover:translate-y-0">
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-white/15 pb-3">
                      <BieuTuong className="h-5 w-5 text-[#f4c758]" />
                      <h3 className="text-base font-extrabold tracking-wide text-[#f4c758]">
                        {vai.ten}
                      </h3>
                    </div>
                    <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-sky-50">
                      {vai.quyenLoi.map((quyen) => (
                        <li key={quyen} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f4c758]" />
                          <span>{quyen}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={daDangNhap ? vai.duongDan : '/dang-nhap'}
                    className="mt-4 inline-flex items-center justify-center gap-1 rounded-full bg-[#f7941d] px-4 py-2 text-xs font-extrabold text-white shadow transition hover:bg-[#e68310]"
                  >
                    Truy cập phân hệ
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PHẦN 6: HƯỚNG DẪN ĐĂNG NHẬP & TÀI KHOẢN DEMO (DẢI TIÊU ĐỀ VÀNG + THẺ NỔI) */}
      <section aria-label="Hướng dẫn đăng nhập tài khoản demo" className="khoi-phan-vung">
        <TieuDePhanMuc
          bienThe="vang"
          tieuDe="HƯỚNG DẪN ĐĂNG NHẬP &amp; TÀI KHOẢN DEMO BẢO VỆ ĐỒ ÁN"
          moTa="Sử dụng ngay các tài khoản mẫu đã tạo sẵn qua script seed để trải nghiệm đầy đủ 3 vai trò"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {HUONG_DAN_TAI_KHOAN.map((muc) => {
            const BieuTuong = muc.BieuTuong;
            return (
              <article
                key={muc.email}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#d6e2ec] bg-white shadow-theNhe the-noi-len dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col items-center bg-[#f8fbfe] py-6 dark:bg-slate-800/50">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#004fad] shadow-[0_0_24px_rgba(0,79,173,0.22)] ring-4 ring-sky-100 transition-transform duration-300 group-hover:scale-110 dark:bg-slate-900 dark:text-sky-300 dark:ring-sky-900/50">
                    <BieuTuong className="h-8 w-8" />
                  </span>
                </div>

                <div className="bg-[#f4c758] px-4 py-2.5 text-center dark:bg-amber-500/90">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#08345c]">
                    {muc.vaiTro}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 text-center">
                  <div className="space-y-2">
                    <p className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-[#08345c] dark:bg-slate-800 dark:text-sky-300">
                      {muc.email}
                      <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Mật khẩu: {muc.matKhau}
                      </span>
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {muc.moTa}
                    </p>
                  </div>

                  <Link
                    to="/dang-nhap"
                    className="mt-4 inline-flex items-center justify-center gap-1 rounded-full border border-[#004fad] px-4 py-1.5 text-xs font-bold text-[#004fad] transition-all duration-200 hover:bg-[#004fad] hover:text-white dark:border-sky-400 dark:text-sky-300 dark:hover:bg-sky-600 dark:hover:text-white"
                  >
                    Đi tới trang Đăng nhập
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
/*
 * [GHI CHÚ HÀM]: TrangChu (LMS360-Inspired Multi-Section Home Page)
 * - Chức năng: Trang chủ chia tách rõ ràng 6 phân khu trực quan (Thanh môn học nhanh, Hero & Vào thi bằng mã, Kỳ thi đang mở, Lưới 6 tính năng xanh nổi, Dải KPI vàng ấm, 3 thẻ Vai trò lật nền navy khi di chuột, và Hướng dẫn tài khoản Demo).
 * - Kiến thức áp dụng: Composition các component LMS360 (ThanhMonHocNhanh, TieuDePhanMuc, TheDeThi), Custom Hook (useGoiDuLieu), CSS Hover Elevation & Slide-Up Overlay, Context API & React Router.
 */
