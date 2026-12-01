import { Loader2 } from 'lucide-react';

export const TaiDuLieuCho = ({ thongDiep = 'Đang tải dữ liệu...', toanManHinh = false }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400 ${
        toanManHinh ? 'min-h-[60vh]' : 'py-12'
      }`}
    >
      <Loader2 className="h-8 w-8 animate-spin text-indigo-600 dark:text-indigo-400" />
      <p className="text-sm font-medium">{thongDiep}</p>
    </div>
  );
};
/*
 * [GHI CHÚ HÀM]: TaiDuLieuCho (Reusable Component)
 * - Chức năng: Hiển thị trạng thái đang tải thân thiện trong khi chờ API phản hồi ở dạng khối nội dung hoặc toàn màn hình.
 * - Kiến thức áp dụng: React Props Default Values, Accessibility (role="status", aria-live="polite"), Tailwind CSS animation.
 */
