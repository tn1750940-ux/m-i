import { Navigate, useLocation } from 'react-router-dom';
import { useXacThuc } from '../ngu_canh/XacThuc_Context.jsx';
import { TaiDuLieuCho } from './TaiDuLieuCho_UIUX.jsx';

export const TuyenDuongBaoVe = ({ children, vaiTroChoPhep = [] }) => {
  const { daDangNhap, nguoiDung, dangKhoiTaoPhien } = useXacThuc();
  const viTriHienTai = useLocation();

  if (dangKhoiTaoPhien) {
    return <TaiDuLieuCho thongDiep="Đang xác minh phiên đăng nhập..." toanManHinh />;
  }

  if (!daDangNhap || !nguoiDung) {
    return <Navigate to="/dang-nhap" replace state={{ tuTrang: viTriHienTai.pathname }} />;
  }

  if (vaiTroChoPhep.length > 0 && !vaiTroChoPhep.includes(nguoiDung.vaiTro)) {
    return <Navigate to="/" replace />;
  }

  return children;
};
/*
 * [GHI CHÚ HÀM]: TuyenDuongBaoVe (Role-based Route Guard Component)
 * - Chức năng: Bảo vệ tuyến đường SPA theo trạng thái đăng nhập và danh sách vai trò được phép bằng <Navigate />, đồng thời lưu đường dẫn gốc để quay lại sau khi đăng nhập.
 * - Kiến thức áp dụng: React Router <Navigate replace state>, useLocation, Context API (useXacThuc), Role-Based Access Control phía Frontend.
 */
