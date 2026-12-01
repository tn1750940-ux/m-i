# Hệ thống Thi Trắc Nghiệm Trực Tuyến (PTIT ExamHub)
> **Bài tập lớn cuối kỳ môn Lập trình Web — Đề tài 2**  
> Ứng dụng Full-stack chuẩn công nghiệp xây dựng bằng **React (Vite) + Tailwind CSS + Redux Toolkit + Context API + Recharts** kết hợp **Node.js + Express + MongoDB (Mongoose Aggregation Pipeline) + JWT + Bcrypt**.

---

## Mục lục
1. [Giới thiệu đề tài & Chức năng theo 3 vai trò](#1-giới-thiệu-đề-tài--chức-năng-theo-3-vai-trò)
2. [Kiến trúc & Cấu trúc thư mục dự án](#2-kiến-trúc--cấu-trúc-thư-mục-dự-án)
3. [Hướng dẫn cài đặt & Chạy trên máy cục bộ (Local)](#3-hướng-dẫn-cài-đặt--chạy-trên-máy-cục-bộ-local)
4. [Danh sách Tài khoản Demo & Mã đề thi mẫu](#4-danh-sách-tài-khoản-demo--mã-đề-thi-mẫu)
5. [Hướng dẫn Triển khai (Deploy) lên Internet & Gắn tên miền (Domain) thực tế](#5-hướng-dẫn-triển-khai-deploy-lên-internet--gắn-tên-miền-domain-thực-tế)

---

## 1. Giới thiệu đề tài & Chức năng theo 3 vai trò

**PTIT ExamHub** giải quyết bài toán tổ chức thi trắc nghiệm trực tuyến an toàn, minh bạch cho các cơ sở đào tạo. Toàn bộ quy trình từ biên soạn ngân hàng câu hỏi, sinh đề ngẫu nhiên, trộn đề riêng từng thí sinh, làm bài đếm ngược chuẩn đồng hồ server, giám sát rời tab cho tới chấm điểm tại máy chủ và phân tích phổ điểm bằng **MongoDB Aggregation Pipeline** đều được thực thi trọn vẹn.

### 1.1. Danh sách chức năng theo 3 vai trò

| Vai trò | Các chức năng chính đã hoàn thiện |
| :--- | :--- |
| **Thí sinh (`thi_sinh`)** | • Xem danh sách kỳ thi đang mở / sắp mở / đã đóng, tìm kiếm debounce theo tên & mã đề, lọc theo môn học.<br>• Vào thi trực tiếp bằng **Mã đề** (ví dụ `LTW2026`).<br>• Làm bài thi với bảng điều hướng câu hỏi phân biệt màu rõ rệt: **đã làm (xanh lá)**, **chưa làm (xám)**, **đánh dấu xem lại (vàng có cờ)**, **đang chọn (viền xanh)**.<br>• Hỗ trợ cả câu **1 đáp án đúng (radio)** và **nhiều đáp án đúng (checkbox)**.<br>• Đồng hồ đếm ngược tính theo thời điểm bắt đầu lưu trên server (**F5 không reset giờ**, hết giờ tự động nộp).<br>• Lưu nháp tức thời bằng **Redux Toolkit + `localStorage`** đồng thời đồng bộ lên server.<br>• Cảnh báo và ghi nhận số lần rời khỏi tab trình duyệt (`visibilitychange` có cleanup).<br>• Nộp bài, xem điểm ngay, đối chiếu đáp án chi tiết kèm giải thích và xem lịch sử các lần thi. |
| **Giảng viên (`giang_vien`)** | • Quản lý ngân hàng câu hỏi CRUD theo môn học, độ khó (`Dễ`, `Trung bình`, `Khó`) và loại câu hỏi (`1 đáp án`, `nhiều đáp án`).<br>• **Nhập (Import) hàng loạt câu hỏi từ file Excel (`.xlsx`, `.xls`) / CSV** kèm tải tệp mẫu chuẩn cột và báo lỗi chi tiết theo từng dòng.<br>• Tạo/sửa đề thi bằng **2 phương thức**: chọn thủ công từng câu hoặc **bốc ngẫu nhiên N câu theo cơ cấu độ khó** (dùng MongoDB `$sample`).<br>• Cấu hình thời gian làm bài, khung giờ mở/đóng đề, số lần thi tối đa, điểm đạt, bật/tắt trộn câu & trộn đáp án.<br>• Xem **điểm trung bình, tỷ lệ đạt, biểu đồ cột phổ điểm (Recharts)** và **bảng xếp hạng/bảng điểm** có tìm kiếm, sắp xếp đa cột và phân trang trên server. |
| **Quản trị viên (`admin`)** | • Quản lý tài khoản người dùng: tạo mới, chỉnh sửa, phân vai trò (`thi_sinh`, `giang_vien`, `admin`), đặt lại mật khẩu, **khóa/mở khóa tài khoản 1 chạm**, xóa an toàn có kiểm tra toàn vẹn dữ liệu.<br>• Quản lý danh mục môn học CRUD kèm thống kê số câu hỏi & số đề thi theo từng môn.<br>• Giám sát tổng quan hệ thống (KPI toàn hệ thống), ngân hàng câu hỏi, đề thi và phổ điểm. |

### 1.2. Đáp ứng đủ 9 tiêu chí kỹ thuật bắt buộc & Bảo mật Đề tài 2
- **Bảo mật chấm thi tuyệt đối tại Backend**: API tuyệt đối loại bỏ trường `laDapAnDung` và `giaiThich` khi thí sinh đang làm bài; server tự chấm điểm và từ chối HTTP `400` nếu nộp bài quá thời lượng hoặc ngoài khung giờ mở/đóng đề.
- **Xác thực & Phân quyền**: Mật khẩu băm bằng `bcrypt` (pre-save hook), JWT có thời hạn với payload tối giản `{ id, vaiTro }`, middleware kiểm tra quyền trên từng endpoint (`401`/`403`) thay vì chỉ ẩn nút ở giao diện.
- **Quản lý State chuẩn tách bạch**: **Context API** cho trạng thái đăng nhập (`XacThuc_Context`) và Dark/Light mode (`GiaoDienSangToi_Context`); **Redux Toolkit** (`BaiThiDangLam_ReduxStore`) cho nghiệp vụ bài thi đang làm.
- **4 Custom Hooks**: `useLuuTruCucBo_Hook.js`, `useChongRungTimKiem_Hook.js`, `useCanhBaoRoiTab_Hook.js`, `useGoiDuLieu_Hook.js`.
- **Ghi chú học tập**: 100% file đặt tên tiếng Việt không dấu kèm hậu tố chức năng (`_UIUX`, `_Logic`, `_RouteAPI`, `_Controller`, `_ModelDB`, `_Middleware`, `_ReduxStore`, `_Hook`, `_Aggregation`) và có khối `[GHI CHÚ HÀM]` ngay dưới từng hàm phục vụ bảo vệ đồ án.

---

## 2. Kiến trúc & Cấu trúc thư mục dự án

```text
HeThongThiTracNghiem_LTW_De2/
├── README.md                                        # Tài liệu dự án & hướng dẫn cài đặt / deploy
├── server/                                          # BACKEND (Node.js + Express + MongoDB)
│   ├── package.json                                 # Khai báo phụ thuộc & lệnh start, dev, seed
│   ├── .env.example                                 # File mẫu biến môi trường bảo mật
│   ├── MayChuChinh_Server.js                        # Khởi tạo Express, CORS whitelist, gắn route & error handler
│   ├── cau_hinh/
│   │   ├── BienMoiTruong_Config.js                  # Đọc & kiểm tra biến môi trường bắt buộc
│   │   └── KetNoiCSDL_Config.js                     # Kết nối & ngắt kết nối MongoDB an toàn
│   ├── mo_hinh/                                     # 5 Collection MongoDB liên kết chặt chẽ
│   │   ├── NguoiDung_ModelDB.js                     # Collection nguoidungs (bcrypt hash, 3 vai trò)
│   │   ├── MonHoc_ModelDB.js                        # Collection monhocs (danh mục môn học)
│   │   ├── CauHoi_ModelDB.js                        # Collection cauhois (lồng danhSachDapAn)
│   │   ├── DeThi_ModelDB.js                         # Collection dethis (tham chiếu CauHoi, khung giờ)
│   │   └── LuotThi_ModelDB.js                       # Collection luotthis (lồng cấu trúc trộn, trả lời, rời tab)
│   ├── xu_ly_logic/
│   │   ├── LoiUngDung_Logic.js                      # Custom Error & wrapper bắt lỗi async
│   │   ├── TaoMaTokenJWT_Logic.js                   # Ký & giải mã JWT tối giản payload
│   │   ├── TronCauHoiVaDapAn_Logic.js               # Thuật toán Fisher-Yates không đột biến mảng
│   │   ├── TinhDiemVaChamBai_Logic.js               # Ẩn đáp án trước nộp & chấm điểm 1/nhiều đáp án
│   │   ├── NhapCauHoiExcel_Logic.js                 # Đọc Excel/CSV hàng loạt & xuất tệp mẫu .xlsx
│   │   └── ThongKePhoDiem_Aggregation.js            # MongoDB Aggregation Pipeline ($facet/$group/$switch/$lookup)
│   ├── trung_gian/
│   │   ├── XacThucVaPhanQuyen_Middleware.js         # Xác thực JWT, chặn tài khoản bị khóa & phân quyền RBAC
│   │   ├── KiemTraDuLieuDauVao_Middleware.js        # Validation đầu vào & kiểm tra ObjectId phía server
│   │   ├── TaiLenTepExcel_Middleware.js             # Multer memoryStorage lọc định dạng .xlsx/.xls/.csv <= 5MB
│   │   └── XuLyLoiTapTrung_Middleware.js            # Bắt 404 & chuẩn hóa lỗi JSON theo mã HTTP 400/401/403/404/409/500
│   ├── dieu_khien/                                  # 7 Controllers xử lý nghiệp vụ
│   │   ├── XacThuc_Controller.js                    # Đăng ký, đăng nhập, hồ sơ, đổi mật khẩu
│   │   ├── NguoiDung_Controller.js                  # CRUD người dùng, khóa/mở khóa (Admin)
│   │   ├── MonHoc_Controller.js                     # CRUD môn học kèm đếm câu hỏi/đề thi
│   │   ├── CauHoi_Controller.js                     # CRUD câu hỏi, thống kê độ khó, import Excel, tải mẫu
│   │   ├── DeThi_Controller.js                      # CRUD đề thi (chọn tay & bốc ngẫu nhiên), tra cứu mã đề
│   │   ├── LuotThi_Controller.js                    # Bắt đầu/khôi phục thi, lưu nháp, rời tab, nộp bài, lịch sử
│   │   └── ThongKe_Controller.js                    # Tổng quan hệ thống, phổ điểm & bảng xếp hạng đề thi
│   ├── tuyen_duong/                                 # 7 RESTful Routers danh từ số nhiều
│   │   ├── XacThuc_RouteAPI.js                      # /api/auth
│   │   ├── NguoiDung_RouteAPI.js                    # /api/users
│   │   ├── MonHoc_RouteAPI.js                       # /api/subjects
│   │   ├── CauHoi_RouteAPI.js                       # /api/questions
│   │   ├── DeThi_RouteAPI.js                        # /api/exams
│   │   ├── LuotThi_RouteAPI.js                      # /api/attempts
│   │   └── ThongKe_RouteAPI.js                      # /api/statistics
│   └── du_lieu_mau/
│       └── tao_du_lieu_mau_Seed.js                  # Script seed 8 user, 4 môn, 36 câu hỏi, 4 đề, 12 lượt thi
│
└── client/                                          # FRONTEND (React 18 + Vite + Tailwind + Redux Toolkit)
    ├── package.json / vite.config.js / tailwind.config.js / vercel.json / .env.example
    ├── index.html                                   # HTML gốc trỏ tới src/KhoiDongUngDung_Main.jsx
    └── src/
        ├── KhoiDongUngDung_Main.jsx                 # Bọc Redux Provider + 2 Context Providers + BrowserRouter
        ├── UngDungChinh_App.jsx                     # Nested Routes + <Outlet />, Dynamic Routes, Bảo vệ vai trò & 404
        ├── GiaoDienChinh_Style.css                  # Tailwind directives & thanh cuộn mượt
        ├── tien_ich/
        │   └── DinhDangDuLieu_Logic.js              # Định dạng ngày giờ VN, thời lượng, nhãn vai trò/độ khó/lỗi
        ├── ngu_canh/
        │   ├── XacThuc_Context.jsx                  # Context API quản lý đăng nhập & xác minh JWT
        │   └── GiaoDienSangToi_Context.jsx          # Context API quản lý Dark/Light mode
        ├── kho_redux/
        │   ├── KhoLuuTruChinh_ReduxStore.js         # configureStore
        │   └── BaiThiDangLam_ReduxStore.js          # createSlice bài thi đang làm + đồng bộ localStorage
        ├── moc_tuy_chinh/                           # 4 Custom Hooks
        │   ├── useLuuTruCucBo_Hook.js               # Đồng bộ state <-> localStorage
        │   ├── useChongRungTimKiem_Hook.js          # Debounce ô tìm kiếm (clearTimeout cleanup)
        │   ├── useCanhBaoRoiTab_Hook.js             # Lắng nghe visibilitychange/blur (removeEventListener cleanup)
        │   └── useGoiDuLieu_Hook.js                 # Hook gọi API có loading/error/refetch & chống race condition
        ├── dich_vu_api/                             # Axios Interceptors + 7 dịch vụ API
        │   ├── MayKhachAxios_API.js
        │   └── (XacThuc/NguoiDung/MonHoc/CauHoi/DeThi/LuotThi/ThongKe)_DichVuAPI.js
        ├── thanh_phan/                              # 24 Component giao diện tái sử dụng (*_UIUX.jsx)
        │   ├── BoCucChinh_UIUX.jsx / ThanhDieuHuong_UIUX.jsx / ChanTrang_UIUX.jsx / TuyenDuongBaoVe_UIUX.jsx
        │   ├── TieuDePhanMuc_UIUX.jsx / ThanhMonHocNhanh_UIUX.jsx / NutCuonLenDau_UIUX.jsx
        │   ├── NutBam_UIUX.jsx / OChonNhapLieu_UIUX.jsx / TaiDuLieuCho_UIUX.jsx / ThongBaoLoi_UIUX.jsx
        │   ├── PhanTrang_UIUX.jsx / HopThoaiXacNhan_UIUX.jsx / TheThongKe_UIUX.jsx / TheDeThi_UIUX.jsx
        │   ├── DongHoDemNguoc_UIUX.jsx / BangDieuHuongCauHoi_UIUX.jsx / HienThiCauHoiThi_UIUX.jsx / CanhBaoGianLan_UIUX.jsx
        │   ├── BieuDoPhoDiem_UIUX.jsx / BangXepHangDiem_UIUX.jsx
        │   └── FormCauHoi_UIUX.jsx / HopThoaiNhapExcel_UIUX.jsx / FormTaoDeThi_UIUX.jsx
        └── trang/                                   # 14 Trang màn hình đầy đủ theo 3 vai trò
            ├── TrangChu_UIUX.jsx / TrangDangNhap_UIUX.jsx / TrangDangKy_UIUX.jsx
            ├── TrangDanhSachKyThi_UIUX.jsx / TrangLamBaiThi_UIUX.jsx / TrangKetQuaBaiThi_UIUX.jsx / TrangLichSuThi_UIUX.jsx
            ├── TrangNganHangCauHoi_UIUX.jsx / TrangQuanLyDeThi_UIUX.jsx / TrangThongKeDeThi_UIUX.jsx
            ├── TrangQuanLyNguoiDung_UIUX.jsx / TrangQuanLyMonHoc_UIUX.jsx
            └── TrangHoSoCaNhan_UIUX.jsx / TrangKhongTimThay404_UIUX.jsx
```

---

## 3. Hướng dẫn cài đặt & Chạy trên máy cục bộ (Local)

### 3.1. Yêu cầu môi trường
- **Node.js**: phiên bản `18.x` trở lên (khuyến nghị `20.x` hoặc `22.x/24.x`).
- **MongoDB**: MongoDB Community Server chạy cục bộ tại cổng `27017` **hoặc** tài khoản miễn phí trên [MongoDB Atlas](https://www.mongodb.com/atlas).

### 3.2. Cấu hình và khởi chạy Backend (`server`)

1. Di chuyển vào thư mục `server` và cài đặt gói phụ thuộc:
   ```bash
   cd server
   npm install
   ```
2. Tạo file `.env` từ file mẫu `.env.example`:
   ```bash
   # Trên Windows PowerShell:
   Copy-Item .env.example .env
   # Trên macOS / Linux:
   cp .env.example .env
   ```
3. Kiểm tra/chỉnh sửa các biến trong `server/.env`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://127.0.0.1:27017/he_thong_thi_trac_nghiem
   JWT_SECRET=chuoi_bi_mat_jwt_dai_va_bao_mat_cua_nhom_ban
   JWT_EXPIRES_IN=7d
   CLIENT_URLS=http://localhost:5173,http://127.0.0.1:5173
   THOI_GIAN_AN_HAN_GIAY=5
   ```
   *(Nếu dùng **MongoDB Atlas**, thay `MONGODB_URI` bằng chuỗi `mongodb+srv://...` theo hướng dẫn ở Mục 5.1).*
4. Nạp dữ liệu mẫu vào MongoDB:
   ```bash
   npm run seed
   ```
5. Khởi chạy máy chủ Backend:
   ```bash
   npm run dev
   ```
   Kiểm tra nhanh tại: `http://localhost:5000/api/health`

### 3.3. Cấu hình và khởi chạy Frontend (`client`)

Mở một cửa sổ terminal thứ 2 tại thư mục gốc dự án:
```bash
cd client
npm install
```
Tạo file `client/.env` từ `client/.env.example`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
Khởi chạy giao diện React (Vite):
```bash
npm run dev
```
Truy cập ứng dụng trên trình duyệt tại: **`http://localhost:5173`**

---

## 4. Danh sách Tài khoản Demo & Mã đề thi mẫu

Sau khi chạy `npm run seed`, toàn bộ tài khoản dưới đây đều sẵn sàng đăng nhập (hoặc bấm **nút điền nhanh 1 chạm** ngay trên trang Đăng nhập):

### 4.1. Tài khoản Demo cho 3 vai trò

| Vai trò | Họ và tên | Email đăng nhập | Mật khẩu | Mã số | Phân hệ mặc định |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Admin** | Nguyễn Quản Trị | `admin@ptit.edu.vn` | `123456` | `AD001` | Quản lý Người dùng, Môn học, Câu hỏi, Đề thi |
| **Giảng viên 1** | TS. Trần Minh Khoa | `giangvien@ptit.edu.vn` | `123456` | `GV001` | Ngân hàng câu hỏi, Quản lý đề thi, Phổ điểm |
| **Giảng viên 2** | ThS. Lê Thu Hương | `giangvien2@ptit.edu.vn` | `123456` | `GV002` | Ngân hàng câu hỏi, Quản lý đề thi, Phổ điểm |
| **Thí sinh 1** | Nguyễn Văn An | `thisinh@ptit.edu.vn` | `123456` | `B22DCCN001` | Vào thi, Làm bài, Lịch sử thi (đã có sẵn 2 bài mẫu) |
| **Thí sinh 2–5** | Bình, Cường, Dung, Đức | `thisinh2@ptit.edu.vn` ... `thisinh5@ptit.edu.vn` | `123456` | `B22DCCN002`–`005` | Đã có dữ liệu trải đều phổ điểm `3.0` → `10.0` |

### 4.2. Danh sách Mã đề thi mẫu để kiểm thử ngay

| Mã đề | Tên kỳ thi | Môn học | Trạng thái | Mục đích kiểm thử khi bảo vệ đồ án |
| :--- | :--- | :--- | :--- | :--- |
| **`LTW2026`** | Kiểm tra Giữa kỳ — Lập trình Web Full-stack | Lập trình Web | **Đang mở** (15 phút, 10 câu, tối đa 3 lượt) | Test vào thi bằng mã đề, trộn câu/đáp án, F5 giữ giờ & nháp, chuyển tab, nộp bài, xem phổ điểm có sẵn 7 bài mẫu |
| **`CSDL2026`** | Đánh giá kiến thức Cơ sở dữ liệu & MongoDB | Cơ sở dữ liệu | **Đang mở** (20 phút, 9 câu bốc ngẫu nhiên, 2 lượt) | Test câu nhiều đáp án, đề tạo ngẫu nhiên theo cơ cấu 3-3-3 và phổ điểm có sẵn 5 bài mẫu |
| **`CTDL2026`** | Thi Cuối kỳ — Cấu trúc dữ liệu & Giải thuật | CTDL & Giải thuật | **Sắp mở** (mở sau 5 ngày) | Test server từ chối vào thi trước giờ mở đề (`400 KY_THI_CHUA_MO`) |
| **`LTW2025`** | Đề ôn tập Lập trình Web (Học kỳ trước) | Lập trình Web | **Đã đóng** (đóng cách đây 2 ngày) | Test server từ chối vào thi/nộp bài sau giờ đóng đề (`400 KY_THI_DA_DONG`) |

---

## 5. Hướng dẫn Triển khai (Deploy) lên Internet & Gắn tên miền (Domain) thực tế

Kiến trúc triển khai chuẩn thực tế (miễn phí cho sinh viên, chạy HTTPS đầy đủ):
```text
Người dùng (Trình duyệt)
   ├── https://tenmien.com       ──▶ Vercel (Frontend React/Vite SPA)
   └── https://api.tenmien.com   ──▶ Render (Backend Node.js/Express REST API)
                                        └──▶ MongoDB Atlas (Cloud Database Cluster)
```

---

### 5.1. Bước 1 — Tạo cơ sở dữ liệu Cloud trên MongoDB Atlas

1. Truy cập [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) và đăng ký/đăng nhập tài khoản miễn phí.
2. Tạo Project mới (ví dụ `ExamHub-LTW`) → bấm **Build a Database** → chọn gói **M0 Free** → chọn khu vực máy chủ gần Việt Nam nhất (**Singapore `ap-southeast-1`**) → bấm **Create Deployment**.
3. **Tạo Database User** (mục *Security → Database Access*):
   - Nhấn **Add New Database User** → chọn xác thực **Password**.
   - Đặt Username (ví dụ: `examhub_user`) và Password mạnh (tránh ký tự đặc biệt như `@`, `#`, `/` hoặc mã hóa URL nếu dùng).
   - Chọn quyền **Read and write to any database** → bấm **Add User**.
4. **Mở quyền truy cập mạng (Network Access)** (mục *Security → Network Access*):
   - Nhấn **Add IP Address** → chọn **Allow Access from Anywhere (`0.0.0.0/0`)** để máy chủ Render có thể kết nối (vì IP của Render thay đổi động) → bấm **Confirm**.
5. **Lấy chuỗi kết nối SRV**:
   - Quay lại mục **Database** → bấm **Connect** → chọn **Drivers (Node.js)**.
   - Sao chép chuỗi kết nối có dạng:
     ```text
     mongodb+srv://examhub_user:<MAT_KHAU>@cluster0.xxxxx.mongodb.net/he_thong_thi_trac_nghiem?retryWrites=true&w=majority&appName=ExamHub
     ```
   - Thay `<MAT_KHAU>` bằng mật khẩu bạn vừa tạo ở bước 3 và nhớ thêm tên database `/he_thong_thi_trac_nghiem` ngay trước dấu `?`.
6. *(Khuyến nghị)* Nạp sẵn dữ liệu mẫu lên Atlas ngay từ máy local bằng cách tạm dán chuỗi này vào `server/.env` và chạy `npm run seed`.

---

### 5.2. Bước 2 — Deploy Backend Express lên Render (hoặc Railway)

#### Cách triển khai với Render (Miễn phí)
1. Đẩy toàn bộ mã nguồn dự án (`client/`, `server/`, `README.md`) lên một repository trên **GitHub**.
2. Truy cập [https://render.com](https://render.com) → đăng nhập bằng GitHub → chọn **New + → Web Service**.
3. Chọn repository dự án của bạn và cấu hình chính xác các trường:
   - **Name**: `examhub-api`
   - **Region**: `Singapore (Southeast Asia)`
   - **Branch**: `main`
   - **Root Directory**: `server` *(rất quan trọng!)*
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
4. Cuộn xuống mục **Environment Variables** và thêm đủ các biến:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | Chuỗi kết nối MongoDB Atlas đã lấy ở Bước 5.1 |
   | `JWT_SECRET` | Chuỗi ngẫu nhiên bảo mật dài >= 32 ký tự (ví dụ sinh bằng `openssl rand -hex 32`) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URLS` | `https://ten-du-an.vercel.app,https://tenmien.com,https://www.tenmien.com` |
   | `THOI_GIAN_AN_HAN_GIAY` | `5` |
5. Bấm **Create Web Service** và chờ 2–3 phút. Khi trạng thái chuyển sang **Live**, bạn sẽ nhận được đường dẫn dạng `https://examhub-api.onrender.com`.
6. Kiểm tra nhanh bằng cách mở trình duyệt tới `https://examhub-api.onrender.com/api/health`.

*(Nếu dùng **Railway**: tạo New Project → Deploy from GitHub Repo → vào Settings đặt Root Directory là `server` → thêm các biến môi trường tương tự ở tab Variables → tab Settings → Networking → bấm **Generate Domain** để lấy URL public).*

---

### 5.3. Bước 3 — Deploy Frontend React/Vite lên Vercel (hoặc Netlify)

#### Cách triển khai với Vercel (Tối ưu nhất cho Vite SPA)
1. Truy cập [https://vercel.com](https://vercel.com) → đăng nhập bằng GitHub → bấm **Add New... → Project**.
2. Import cùng repository GitHub dự án của bạn và cấu hình:
   - **Framework Preset**: `Vite`
   - **Root Directory**: bấm **Edit** và chọn thư mục `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Mở mục **Environment Variables** và thêm biến kết nối API Backend:
   | Name | Value |
   | :--- | :--- |
   | `VITE_API_BASE_URL` | `https://examhub-api.onrender.com/api` *(sau khi gắn tên miền ở Bước 5.4 thì đổi thành `https://api.tenmien.com/api`)* |
4. Bấm **Deploy**. File `client/vercel.json` đã được cấu hình sẵn quy tắc `rewrites` trỏ mọi đường dẫn về `/index.html`, đảm bảo khi tải lại trang (F5) trên các route động như `/lam-bai-thi/:id` hay `/ket-qua/:id` không bao giờ gặp lỗi 404.
5. Quay lại **Render → Environment Variables**, cập nhật `CLIENT_URLS` có chứa đúng domain Vercel vừa nhận (không có dấu `/` ở cuối) rồi bấm **Save Changes** để Backend chấp nhận CORS từ Frontend.

*(Nếu dùng **Netlify**: chọn Base directory `client`, Build command `npm run build`, Publish directory `dist`, thêm file `_redirects` với nội dung `/* /index.html 200` vào `client/public/` và đặt biến `VITE_API_BASE_URL` trong Site Configuration → Environment variables).*

---

### 5.4. Bước 4 — Mua tên miền, cấu hình DNS (`A` / `CNAME`) & kích hoạt HTTPS/SSL

#### 1. Lựa chọn & đăng ký tên miền
- **Tên miền trả phí giá tốt** (~25.000đ – 250.000đ/năm đầu cho `.xyz`, `.io.vn`, `.id.vn`, `.com`): mua tại [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/), [Namecheap](https://www.namecheap.com/), [Porkbun](https://porkbun.com/), hoặc nhà đăng ký Việt Nam (Tenten, Vietnix, INET — sinh viên Việt Nam dưới 23 tuổi thường được đăng ký tên miền `.id.vn` miễn phí 2 năm theo chương trình VNNIC).
- **Tên miền miễn phí cho sinh viên**: đăng ký **GitHub Student Developer Pack** (bằng email `.edu.vn`) để nhận miễn phí 1 năm tên miền `.me` (Namecheap), `.tech` hoặc `.live` (Name.com).

#### 2. Gắn tên miền chính (`tenmien.com`) về Frontend Vercel
1. Vào dự án trên **Vercel → Settings → Domains**.
2. Nhập tên miền chính `tenmien.com` → bấm **Add** (chọn khuyến nghị chuyển hướng `www.tenmien.com` ↔ `tenmien.com`).
3. Vercel sẽ hiển thị các bản ghi DNS cần thêm. Đăng nhập trang quản trị DNS của nhà cung cấp tên miền (ví dụ Namecheap Advanced DNS hoặc Cloudflare DNS) và tạo 2 bản ghi:

   | Type (Loại) | Host / Name | Value / Target | Proxy / TTL |
   | :--- | :--- | :--- | :--- |
   | **`A`** | `@` | `76.76.21.21` *(hoặc IP mới nhất Vercel hiển thị)* | Auto / DNS Only |
   | **`CNAME`** | `www` | `cname.vercel-dns.com` | Auto / DNS Only |

#### 3. Gắn tên miền phụ (`api.tenmien.com`) về Backend Render
1. Vào Web Service trên **Render → Settings → Custom Domains** → bấm **Add Custom Domain**.
2. Nhập tên miền phụ `api.tenmien.com` → bấm **Save**.
3. Quay lại trang quản trị DNS tên miền và thêm bản ghi `CNAME`:

   | Type (Loại) | Host / Name | Value / Target | Proxy / TTL |
   | :--- | :--- | :--- | :--- |
   | **`CNAME`** | `api` | `examhub-api.onrender.com` *(domain `.onrender.com` của bạn)* | Auto / DNS Only |

4. Quay lại **Render → Custom Domains** bấm **Verify**. Chờ khoảng 5–15 phút để DNS cập nhật toàn cầu.

#### 4. Kích hoạt chứng chỉ bảo mật HTTPS / SSL & đồng bộ biến môi trường
- **Chứng chỉ SSL/TLS tự động (Let's Encrypt)**: Cả **Vercel** và **Render** đều tự động cấp phát và gia hạn miễn phí chứng chỉ HTTPS ngay sau khi xác minh bản ghi DNS thành công *(lưu ý nếu dùng Cloudflare DNS trong lúc xác minh, hãy tạm tắt đám mây cam sang chế độ **DNS Only (xám)** để Render/Vercel xác thực chứng chỉ Let's Encrypt không bị chặn, sau khi có tích xanh SSL mới bật lại nếu cần)*.
- **Cập nhật lại 2 biến môi trường cuối cùng**:
  1. Trên **Render (`server`)**: cập nhật `CLIENT_URLS=https://tenmien.com,https://www.tenmien.com` → Save & Redeploy.
  2. Trên **Vercel (`client`)**: cập nhật `VITE_API_BASE_URL=https://api.tenmien.com/api` → vào tab **Deployments** bấm **Redeploy** để Vite đóng gói biến môi trường mới vào bản build production.
- Truy cập **`https://tenmien.com`** và kiểm tra biểu tượng ổ khóa bảo mật HTTPS trên thanh địa chỉ, đăng nhập thử bằng tài khoản demo và hoàn thành trọn vẹn một lượt thi!

---

*Chúc nhóm bạn bảo vệ đồ án đạt điểm tối đa!*
