import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ThanhDieuHuong } from './ThanhDieuHuong_UIUX.jsx';
import { ChanTrang } from './ChanTrang_UIUX.jsx';
import { NutCuonLenDau } from './NutCuonLenDau_UIUX.jsx';

export const BoCucChinh = () => {
  const [thuGonSidebar, setThuGonSidebar] = useState(false);

  return (
    <div className="min-h-screen bg-[#f1f4f8] text-slate-900 transition-colors dark:bg-[#09111f] dark:text-slate-100">
      <ThanhDieuHuong
        thuGonSidebar={thuGonSidebar}
        khiChuyenSidebar={() => setThuGonSidebar((cu) => !cu)}
      />

      <div
        className={`flex min-h-screen flex-col pt-[68px] transition-all duration-300 ${
          thuGonSidebar ? 'lg:pl-0' : 'lg:pl-[88px]'
        }`}
      >
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
        <ChanTrang />
      </div>

      <NutCuonLenDau />
    </div>
  );
};
/*
 * [GHI CHÚ HÀM]: BoCucChinh (LMS360 App-Shell Layout Component)
 * - Chức năng: Khung bố cục App-Shell gồm Header cố định, thanh bên trái có thể thu gọn, vùng nội dung chính <main><Outlet /></main>, chân trang xanh băng và nút nổi cuộn đầu trang.
 * - Kiến thức áp dụng: React Router Nested Routes + <Outlet />, React useState quản lý trạng thái thu gọn sidebar, HTML5 ngữ nghĩa (<main>).
 */
