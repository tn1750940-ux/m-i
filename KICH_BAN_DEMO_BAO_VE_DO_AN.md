# HƯỚNG DẪN & KỊCH BẢN DEMO BẢO VỆ ĐỒ ÁN (ĐỀ TÀI 2 — EXAMHUB)
> **Tài liệu thực hành trực tiếp khi quay Video Demo (5–10 phút) và Bảo vệ vấn đáp trên lớp**  
> Bao gồm: Cấu hình gửi OTP Email thật, Bộ 3 file Excel/CSV mẫu dựng sẵn, Kịch bản demo **6 khối giải pháp kỹ thuật trên Trang chủ** và **các nghiệp vụ đặc biệt riêng của từng vai trò (Thí sinh — Giảng viên — Admin)**.

---

## Mục lục
1. [Chuẩn bị trước giờ Demo & Bộ file mẫu đi kèm](#1-chuẩn-bị-trước-giờ-demo--bộ-file-mẫu-đi-kèm)
2. [Hướng dẫn bật gửi OTP Email thật (Quên mật khẩu) & Nút Hiện/Ẩn mật khẩu](#2-hướng-dẫn-bật-gửi-otp-email-thật-quên-mật-khẩu--nút-hiệnẩn-mật-khẩu)
3. [Kịch bản Demo chi tiết 6 Khối Chức năng Kỹ thuật trên Trang chủ](#3-kịch-bản-demo-chi-tiết-6-khối-chức-năng-kỹ-thuật-trên-trang-chủ)
4. [Kịch bản Demo các Chức năng Đặc biệt riêng theo từng Vai trò](#4-kịch-bản-demo-các-chức-năng-đặc-biệt-riêng-theo-từng-vai-trò)
5. [Kịch bản khung quay Video Demo 7 phút (Đúng chuẩn nộp bài)](#5-kịch-bản-khung-quay-video-demo-7-phút-đúng-chuẩn-nộp-bài)

---

## 1. Chuẩn bị trước giờ Demo & Bộ file mẫu đi kèm

### 1.1. Làm mới dữ liệu sạch trước buổi quay video / bảo vệ
Trước khi quay video hoặc lên bục bảo vệ, chạy lại lệnh seed để CSDL có trạng thái chuẩn nhất:
```powershell
cd "C:\Users\Nguyen Huu Thanh\.gemini\antigravity\scratch\HeThongThiTracNghiem_LTW_De2\server"
npm run seed
npm run dev
```
Mở cửa sổ PowerShell thứ 2 chạy Frontend:
```powershell
cd "C:\Users\Nguyen Huu Thanh\.gemini\antigravity\scratch\HeThongThiTracNghiem_LTW_De2\client"
npm run dev
```

### 1.2. Bộ 3 file dữ liệu mẫu dựng sẵn trong thư mục `du_lieu_demo_bao_ve/`
Tôi đã tạo sẵn 3 tệp thực tế ngay tại thư mục `du_lieu_demo_bao_ve/` để bạn không phải tự gõ lúc demo:

| Tên file trong `du_lieu_demo_bao_ve/` | Nội dung bên trong | Dùng để Demo tính năng gì? |
| :--- | :--- | :--- |
| **`1_CauHoi_HopLe_Demo_Import.xlsx`** | **8 câu hỏi chuẩn 100%** thuộc môn **Mạng máy tính (`INT1336`)** — gồm 3 câu Dễ, 3 câu Trung bình, 2 câu Khó; có đủ cả câu `1 đáp án` và `nhiều đáp án đúng`. | Demo nhập hàng loạt thành công `8/8` câu vào môn Mạng máy tính (vốn đang có `0` câu), sau đó dùng chính 8 câu này để tạo đề thi bốc ngẫu nhiên! |
| **`2_CauHoi_CoDongLoi_Demo_Validation.xlsx`** | **5 dòng** gồm 3 câu đúng và **2 dòng cố tình cài lỗi**:<br>• **Dòng 3**: Để trống nội dung câu hỏi.<br>• **Dòng 5**: Loại `mot_dap_an` nhưng điền `A,B` (2 đáp án đúng). | Demo trực tiếp dòng chữ trên thẻ: **"Báo lỗi kiểm tra dữ liệu chi tiết từng dòng"** — hệ thống vẫn nạp 3 câu đúng và chỉ đích danh lỗi tại Dòng 3 & Dòng 5! |
| **`3_CauHoi_Demo_Import.csv`** | **4 câu hỏi định dạng `.csv`** chuẩn UTF-8 (có BOM tiếng Việt không lỗi font). | Chứng minh hệ thống đọc mượt cả định dạng **CSV** lẫn **Excel (`.xlsx`)**. |

---

## 2. Hướng dẫn bật gửi OTP Email thật (Quên mật khẩu) & Nút Hiện/Ẩn mật khẩu

### 2.1. Nút Hiện / Ẩn mật khẩu (Con mắt)
- Đã tích hợp tự động vào mọi ô mật khẩu trên toàn hệ thống: **Đăng nhập**, **Đăng ký**, **Quên mật khẩu**, **Đổi mật khẩu (Hồ sơ cá nhân)** và **Tạo/Đặt lại mật khẩu (Admin)**.
- Khi nhập mật khẩu, bấm biểu tượng **con mắt** ở góc phải ô nhập để kiểm tra ký tự vừa gõ.

### 2.2. Cấu hình gửi mã OTP 6 chữ số về Email thật (Chỉ mất 1 phút với Gmail)
Hệ thống hỗ trợ **2 chế độ linh hoạt**:
- **Chế độ 1 — Chưa điền SMTP (Mặc định chạy ngay không cần cấu hình):** Khi bấm *Quên mật khẩu*, mã OTP 6 chữ số vẫn được sinh ngẫu nhiên, băm SHA-256 lưu vào MongoDB và **in rõ trong cửa sổ Terminal đang chạy `server`** để bạn test luồng đặt lại mật khẩu ngay lập tức.
- **Chế độ 2 — Gửi Email HTML thật tới hộp thư Gmail / Edu thật (Khuyên dùng khi demo):**
  1. Đăng nhập tài khoản Gmail cá nhân của bạn → mở trang quản lý Google Account: `https://myaccount.google.com/security`
  2. Bật **Xác minh 2 bước (2-Step Verification)** nếu chưa bật.
  3. Truy cập thẳng link tạo Mật khẩu ứng dụng: `https://myaccount.google.com/apppasswords`
  4. Đặt tên ứng dụng là `ExamHub` → bấm **Create** → Google cấp cho bạn **1 chuỗi 16 ký tự** (ví dụ: `abcd efgh ijkl mnop`).
  5. Mở file `server/.env` và điền 2 dòng:
     ```env
     SMTP_USER=dia_chi_gmail_cua_ban@gmail.com
     SMTP_PASS=abcdefghijklmnop
     ```
  6. Khởi động lại `server` (`Ctrl + C` rồi `npm run dev`).
- **Cách Demo Quên mật khẩu ăn điểm tuyệt đối:**
  1. Đăng ký nhanh 1 tài khoản Thí sinh bằng **chính địa chỉ Gmail thật trên điện thoại của bạn** (ví dụ `tenban@gmail.com`).
  2. Quay ra màn hình Đăng nhập → bấm **"Quên mật khẩu?"** → nhập `tenban@gmail.com` → bấm **Gửi mã xác minh OTP**.
  3. Mở hộp thư Gmail thật cho giảng viên xem email HTML mang thương hiệu **EXAMHUB** chứa mã OTP 6 chữ số → nhập mã OTP + mật khẩu mới (bấm nút con mắt để kiểm tra) → đặt lại thành công và đăng nhập bằng mật khẩu mới! *(Có thể thử nhập sai OTP 1 lần để thấy hệ thống báo `còn 4 lần thử` chống vét cạn brute-force).*

---

## 3. Kịch bản Demo chi tiết 6 Khối Chức năng Kỹ thuật trên Trang chủ

### Khối 1: TRỘN ĐỀ & ĐÁP ÁN TỰ ĐỘNG (Thuật toán Fisher-Yates)
1. Mở song song **1 cửa sổ Chrome thường** (đăng nhập `thisinh@ptit.edu.vn` / `123456`) và **1 cửa sổ Ẩn danh - Incognito** (đăng nhập `thisinh2@ptit.edu.vn` / `123456`).
2. Cả 2 cùng nhập mã đề **`LTW2026`** ở ô *"Vào thi nhanh bằng Mã đề"* trên Trang chủ.
3. Đặt 2 cửa sổ cạnh nhau:
   - **Câu số 1** của Thí sinh 1 khác hẳn Câu số 1 của Thí sinh 2.
   - Tìm cùng 1 câu hỏi ở 2 bên: thứ tự phương án **A, B, C, D** cũng đã được xáo trộn khác nhau.
4. Bấm tải lại trang (**`F5`**) trên cửa sổ Thí sinh 1: thứ tự câu hỏi và thứ tự đáp án của Thí sinh 1 **giữ nguyên 100%** (nhờ lưu bản chụp `cauTrucDaTron` trong MongoDB).

### Khối 2: ĐỒNG HỒ CHUẨN MÁY CHỦ (Server-Authoritative Timer)
1. Đang ở trong phòng thi `LTW2026`, giả sử đồng hồ đang đếm ở `14:12`.
2. Tích chọn 3–4 câu trả lời, sau đó bấm **`F5`** (hoặc đóng hẳn tab trình duyệt rồi vào lại đề `LTW2026` bấm *"Tiếp tục làm bài"*):
   - Đồng hồ **tiếp tục đếm từ `14:08`** (tính từ `thoiDiemHetHan` lưu trên server), **tuyệt đối không bị reset lại `15:00`**.
   - Các đáp án vừa chọn vẫn còn nguyên nhờ đồng bộ **Redux Toolkit + `localStorage` + `PATCH /draft`**.
3. *(Mẹo demo tự động nộp khi hết giờ)*: Dùng tài khoản Giảng viên tạo nhanh 1 đề có **Thời gian làm bài = `1 phút`**, cho Thí sinh vào làm và đợi 60 giây — khi đồng hồ nhấp nháy đỏ chạm **`00:00`**, hệ thống tự động thu bài, chấm điểm và chuyển thẳng sang trang Kết quả với nhãn *"Tự động nộp khi hết giờ"*.

### Khối 3: GIÁM SÁT & BẢO MẬT PHÒNG THI
1. **Chứng minh không lộ đáp án đúng trước khi nộp:**
   - Trong lúc Thí sinh đang làm bài, nhấn **`F12` → tab Network → chọn request `/api/attempts/...` → tab Preview/Response**.
   - Mở mảng `danhSachCauHoi[0].danhSachDapAn`: chỉ cho giảng viên thấy mỗi phương án chỉ có `_id` và `noiDung`, **tuyệt đối không có trường `laDapAnDung` hay `giaiThich`**.
2. **Demo cảnh báo và ghi nhận rời tab (`visibilitychange`):**
   - Đang ở phòng thi, bấm mở 1 tab mới (ví dụ mở Google) rồi quay lại tab bài thi.
   - Lập tức hộp thoại cảnh báo vàng ***"Phát hiện rời khỏi tab làm bài! Số lần vi phạm: 1 lần"*** bật lên, thanh trạng thái ghi nhận số lần rời tab, và server cộng dồn vào CSDL để Giảng viên thấy ngay trên Bảng điểm.
3. **Demo từ chối ngoài khung giờ mở/đóng đề:**
   - Ở ô nhập mã đề trên Trang chủ, nhập thử **`CTDL2026`** (đề sắp mở sau 5 ngày) → bị chặn với thông báo rõ ngày giờ mở.
   - Nhập thử **`LTW2025`** (đề đã đóng) → bị chặn ngay `Kỳ thi đã kết thúc khung giờ mở đề`.

### Khối 4: NHẬP CÂU HỎI EXCEL / CSV
1. Đăng nhập tài khoản **Giảng viên** (`giangvien@ptit.edu.vn` / `123456`) → vào menu **CÂU HỎI (`Ngân hàng câu hỏi`)**.
2. Lọc môn **`INT1336 - Mạng máy tính`** → thấy hiện đang trống (`0` câu hỏi).
3. Bấm nút xanh **`Nhập Excel / CSV`**:
   - Bấm **`Tải file mẫu .xlsx`** để cho thấy hệ thống tự sinh tệp mẫu chuẩn cột ngay từ RAM.
   - Chọn môn **`INT1336 - Mạng máy tính`** → chọn tệp `du_lieu_demo_bao_ve/1_CauHoi_HopLe_Demo_Import.xlsx` → bấm **Tiến hành nhập câu hỏi** → Báo thành công **8 câu hỏi** (gồm cả câu 1 đáp án và nhiều đáp án).
4. Tiếp tục chọn tệp `du_lieu_demo_bao_ve/2_CauHoi_CoDongLoi_Demo_Validation.xlsx` → bấm nhập → Hệ thống báo: ***"Đã nhập thành công 3 câu hỏi (bỏ qua 2 dòng lỗi)"*** kèm danh sách chi tiết lỗi tại **Dòng 3** và **Dòng 5**!
5. *(Tùy chọn)* Nhập thêm tệp `3_CauHoi_Demo_Import.csv` để chứng minh đọc tốt cả file `.csv`.

### Khối 5: SINH ĐỀ THEO MA TRẬN ĐỘ KHÓ (`$sample`)
1. Vẫn ở tài khoản Giảng viên → vào menu **ĐỀ THI (`Quản lý đề thi`)** → bấm **`Tạo đề thi mới`**.
2. Chọn môn **`INT1336 - Mạng máy tính`** (lúc này hệ thống tự đếm trực tiếp ngân hàng vừa nhập ở Khối 4).
3. Chuyển sang chế độ **`Bốc ngẫu nhiên theo độ khó`**:
   - Giao diện hiện rõ số câu tối đa của từng mức (ví dụ `Câu Dễ (tối đa 4)`, `Trung bình (tối đa 4)`, `Câu Khó (tối đa 3)`).
   - Thử nhập số câu Dễ = `50` → bấm Tạo đề → hệ thống chặn và báo lỗi vượt số câu ngân hàng.
   - Sửa lại cơ cấu hợp lệ `2 Dễ - 2 Trung bình - 1 Khó`, đặt mã đề **`MMT2026`**, thời lượng `10 phút` → bấm **Tạo đề thi** → Đề thi được bốc ngẫu nhiên bằng MongoDB `$sample` và mở thi ngay!

### Khối 6: PHỔ ĐIỂM AGGREGATION PIPELINE & BẢNG XẾP HẠNG
1. Trong trang **Quản lý đề thi**, tại dòng đề **`LTW2026`** (đã có sẵn 7 lượt nộp mẫu trải rộng từ điểm 3 đến điểm 10), bấm nút **`Thống kê`**.
2. Giới thiệu lần lượt từ trên xuống dưới:
   - **4 thẻ KPI tổng quan**: Điểm trung bình, Tỷ lệ đạt yêu cầu (%), Tổng lượt nộp & Tổng số lần cảnh báo rời tab.
   - **Biểu đồ cột Phổ điểm (Recharts)**: Di chuột qua từng cột (`0-2`, `2-4`, `4-5`, `5-6.5`, `6.5-8`, `8-9`, `9-10`) để hiện tooltip số bài & tỷ lệ phần trăm được tính trực tiếp từ **MongoDB Aggregation Pipeline (`$facet` + `$switch` + `$group`)**.
   - **Bảng điểm & Xếp hạng**: Bấm tiêu đề cột **`Điểm`**, **`Thời gian`**, **`Rời tab`** để sắp xếp trực tiếp từ server; gõ tìm tên thí sinh `"Cường"` vào ô tìm kiếm; bấm nút **`Xem bài`** ở cuối dòng để xem chi tiết từng câu đúng/sai của thí sinh đó.

---

## 4. Kịch bản Demo các Chức năng Đặc biệt riêng theo từng Vai trò

### 4.1. Vai trò Thí sinh (`thisinh@ptit.edu.vn` / `123456`)
- **Thanh lọc nhanh môn học bám dính (Sticky Subject Strip)**: Bấm từng viên thuốc môn học ngay dưới Header để lọc đề tức thì.
- **Bảng điều hướng màu sắc trực quan khi làm bài**:
  - Câu chưa chọn: **màu xám**.
  - Câu đã chọn đáp án (hỗ trợ cả Radio 1 đáp án & Checkbox nhiều đáp án): đổi sang **màu xanh lá**, thanh tiến độ `%` tự tăng.
  - Bấm nút **"Đánh dấu xem lại"**: ô số câu chuyển sang **màu vàng kèm biểu tượng lá cờ** để nhắc kiểm tra lại trước khi nộp.
- **Hộp thoại kiểm tra trước khi nộp**: Khi bấm *Nộp bài thi*, popup thống kê rõ bao nhiêu câu *Đã làm / Chưa làm / Xem lại* để tránh nộp nhầm khi còn sót câu.
- **Xem giải thích chi tiết & Giới hạn số lượt thi**: Nộp xong thấy ngay điểm số, đáp án đúng tô xanh, đáp án chọn sai tô đỏ kèm khung **Giải thích** bên dưới từng câu; vào **Lịch sử** để xem lại mọi lần thi trước đó.

### 4.2. Vai trò Giảng viên (`giangvien@ptit.edu.vn` / `123456` & `giangvien2@ptit.edu.vn` / `123456`)
- **Thêm/bớt phương án động (2 → 6 đáp án)**: Khi thêm câu hỏi mới, bấm *"Thêm phương án"* để mở rộng lên E, F; khi đổi từ *"Nhiều đáp án"* về *"Một đáp án"*, form tự động chuẩn hóa giữ lại duy nhất 1 đáp án đúng.
- **Bảo vệ quyền sở hữu ở tầng API (Ownership Check — điểm cộng bảo mật)**:
  - Đăng nhập `giangvien2@ptit.edu.vn` → thử bấm **Sửa** hoặc **Xóa** một câu hỏi của môn *Lập trình Web* (do `giangvien@ptit.edu.vn` tạo) → Server chặn ngay với lỗi **`403 — Bạn chỉ có quyền chỉnh sửa/xóa câu hỏi do chính mình tạo`**!
- **Bảo vệ toàn vẹn tham chiếu dữ liệu (`409 Conflict`)**:
  - Thử xóa 1 câu hỏi đang nằm trong đề thi `LTW2026` → Server từ chối xóa và báo rõ *câu hỏi đang nằm trong bao nhiêu đề thi* để không làm hỏng lịch sử chấm điểm.
- **Sao chép mã đề 1 chạm**: Bấm trực tiếp vào nhãn mã đề `LTW2026` trong bảng quản lý để copy gửi nhanh cho lớp.

### 4.3. Vai trò Quản trị viên — Admin (`admin@ptit.edu.vn` / `123456`)
- **Khóa / Mở khóa tài khoản tức thời (1 chạm)**:
  1. Vào menu **TÀI KHOẢN (`Quản lý người dùng`)**.
  2. Tại dòng của `Hoàng Minh Đức (thisinh5@ptit.edu.vn)`, bấm biểu tượng **Ổ khóa** → tài khoản chuyển sang trạng thái **`Bị khóa`**.
  3. Sang cửa sổ ẩn danh thử đăng nhập `thisinh5@ptit.edu.vn` / `123456` → Bị chặn ngay **`403 — Tài khoản của bạn đang bị khóa`** (kể cả người đang cầm JWT cũ gọi API cũng bị middleware `xacThucNguoiDung` chặn ngay lập tức!).
  4. Bấm mở khóa lại → đăng nhập bình thường.
- **Chốt chặn an toàn tự khóa / tự hạ quyền Admin**:
  - Tài khoản Admin đang đăng nhập có nhãn **`Bạn`**, hệ thống ẩn nút khóa/xóa chính mình và chặn ở cả phía server nếu cố gọi API tự hạ quyền hoặc tự khóa.
- **Bảo toàn lịch sử thi khi xóa người dùng / môn học**:
  - Thử xóa 1 thí sinh đã có bài thi (VD: `Nguyễn Văn An`) hoặc xóa môn `Lập trình Web` → Server chặn `409` và hướng dẫn **khóa tài khoản thay vì xóa vĩnh viễn** để không làm mất dữ liệu thống kê phổ điểm.
- **Chế độ Giao diện Sáng / Tối (Light / Dark Mode)**: Bấm biểu tượng Mặt trời / Mặt trăng trên Header để trình diễn toàn bộ bảng màu và hộp chọn tùy chỉnh `HopChonTuyChinh` đồng bộ hoàn hảo ở cả 2 chế độ.

---

## 5. Kịch bản khung quay Video Demo 7 phút (Đúng chuẩn nộp bài)

| Mốc thời gian | Phân cảnh quay | Nội dung thao tác chính |
| :---: | :--- | :--- |
| **0:00 – 0:45** | **Giới thiệu & Trang chủ** | Lướt Trang chủ 6 phân khu, di chuột cho các thẻ nổi lên & thẻ 3 vai trò trượt lớp phủ navy, chuyển đổi nhanh chế độ Sáng/Tối, thử nút Hiện/Ẩn mật khẩu & màn hình Quên mật khẩu OTP. |
| **0:45 – 2:15** | **Vai trò Admin** | Đăng nhập `admin@ptit.edu.vn` → Xem KPI tổng quan → Quản lý môn học → Quản lý người dùng (tạo mới 1 user, khóa thử 1 thí sinh rồi thử đăng nhập bên tab ẩn danh bị chặn `403`, sau đó mở khóa lại). |
| **2:15 – 4:15** | **Vai trò Giảng viên** | Đăng nhập `giangvien@ptit.edu.vn` → Ngân hàng câu hỏi → Import file `1_CauHoi_HopLe_Demo_Import.xlsx` (8 câu) và `2_CauHoi_CoDongLoi_Demo_Validation.xlsx` (báo lỗi dòng 3 & 5) → Sang Quản lý đề thi tạo đề mới bốc ngẫu nhiên theo ma trận độ khó. |
| **4:15 – 6:00** | **Vai trò Thí sinh** | Mở 2 cửa sổ cho thấy đề trộn khác nhau → Làm bài (câu 1 đáp án, nhiều đáp án, cờ xem lại) → Bấm `F5` chứng minh không mất câu đã chọn & không reset giờ → Chuyển sang tab khác để hiện cảnh báo rời tab → Mở F12 Network chỉ rõ JSON không chứa đáp án đúng → Nộp bài, xem điểm, giải thích đáp án & lịch sử thi. |
| **6:00 – 7:00** | **Thống kê Phổ điểm** | Quay lại tab Giảng viên mở Thống kê đề `LTW2026` → Trình diễn biểu đồ cột phổ điểm Recharts (Aggregation Pipeline), sắp xếp bảng xếp hạng và bấm xem chi tiết bài làm của thí sinh vừa nộp. |
