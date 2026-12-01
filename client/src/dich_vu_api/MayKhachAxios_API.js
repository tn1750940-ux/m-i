import axios from 'axios';

export const KHOA_TOKEN_LUU_TRU = 'examhub_jwt_token';
export const KHOA_NGUOI_DUNG_LUU_TRU = 'examhub_nguoi_dung';

const diaChiGocAPI =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const mayKhachAxios = axios.create({
  baseURL: diaChiGocAPI,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

mayKhachAxios.interceptors.request.use(
  (cauHinh) => {
    const maToken = window.localStorage.getItem(KHOA_TOKEN_LUU_TRU);
    if (maToken) {
      return {
        ...cauHinh,
        headers: {
          ...cauHinh.headers,
          Authorization: `Bearer ${maToken}`,
        },
      };
    }
    return cauHinh;
  },
  (loi) => Promise.reject(loi)
);
/*
 * [GHI CHÚ HÀM]: Request Interceptor (mayKhachAxios)
 * - Chức năng: Tự động đính kèm Header Authorization: Bearer <JWT> vào mọi request gửi tới Backend nếu người dùng đã đăng nhập.
 * - Kiến thức áp dụng: Axios Interceptors, Vite env (import.meta.env.VITE_API_BASE_URL), ES6 Spread không đột biến trực tiếp object cấu hình.
 */

mayKhachAxios.interceptors.response.use(
  (phanHoi) => phanHoi.data,
  (loi) => {
    const maTrangThai = loi?.response?.status;
    const maLoi = loi?.response?.data?.maLoi;

    if (
      maTrangThai === 401 &&
      ['TOKEN_HET_HAN', 'TOKEN_KHONG_HOP_LE', 'TAI_KHOAN_KHONG_TON_TAI'].includes(maLoi)
    ) {
      window.localStorage.removeItem(KHOA_TOKEN_LUU_TRU);
      window.localStorage.removeItem(KHOA_NGUOI_DUNG_LUU_TRU);
      window.dispatchEvent(new CustomEvent('examhub:het-phien-dang-nhap'));
    }

    return Promise.reject(loi);
  }
);
/*
 * [GHI CHÚ HÀM]: Response Interceptor (mayKhachAxios)
 * - Chức năng: Rút gọn dữ liệu trả về thành response.data và tự động xóa phiên đăng nhập + phát sự kiện thông báo nếu JWT hết hạn hoặc không hợp lệ (HTTP 401).
 * - Kiến thức áp dụng: Axios Response Interceptor, CustomEvent DOM, xử lý hết phiên JWT tập trung ở Frontend.
 */
