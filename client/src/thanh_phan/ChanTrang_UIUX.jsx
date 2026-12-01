import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, BookOpen, BarChart3, Award } from 'lucide-react';

export const ChanTrang = () => {
  return (
    <footer className="mt-14 border-t border-[#c9dfee] bg-gradient-to-b from-[#e4f1fb] via-[#f2f8fd] to-white text-slate-700 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Cột 1: Thương hiệu */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ec1921] text-white shadow">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <p className="text-base font-black text-[#08345c] dark:text-white">
                  EXAM<span className="text-[#004fad] dark:text-sky-400">HUB</span>
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Hệ thống thi trắc nghiệm trực tuyến
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Nền tảng tổ chức kiểm tra, đánh giá trực tuyến chuẩn công nghiệp với cơ chế chấm bài tại server,
              đồng hồ đồng bộ máy chủ, chống chuyển tab và phân tích phổ điểm trực quan.
            </p>
          </div>

          {/* Cột 2: Liên kết phân hệ */}
          <div>
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#004fad] dark:text-sky-400">
              <BookOpen className="h-4 w-4" />
              Phân hệ chức năng
            </h3>
            <ul className="mt-3 space-y-2 text-xs font-medium">
              <li>
                <Link to="/ky-thi" className="transition hover:text-[#004fad] hover:underline dark:hover:text-sky-300">
                  • Danh sách kỳ thi đang mở & vào bằng mã đề
                </Link>
              </li>
              <li>
                <Link to="/lich-su-thi" className="transition hover:text-[#004fad] hover:underline dark:hover:text-sky-300">
                  • Lịch sử bài làm & đối chiếu đáp án chi tiết
                </Link>
              </li>
              <li>
                <Link to="/giang-vien/cau-hoi" className="transition hover:text-[#004fad] hover:underline dark:hover:text-sky-300">
                  • Ngân hàng câu hỏi & Nhập hàng loạt Excel/CSV
                </Link>
              </li>
              <li>
                <Link to="/giang-vien/de-thi" className="transition hover:text-[#004fad] hover:underline dark:hover:text-sky-300">
                  • Quản lý đề thi, Phổ điểm & Bảng xếp hạng
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Công nghệ & Bảo mật */}
          <div>
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#004fad] dark:text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              Kiến trúc & Công nghệ
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'React 18 + Vite',
                'Tailwind CSS',
                'Redux Toolkit',
                'Context API',
                'Express REST API',
                'MongoDB Aggregation',
                'JWT + Bcrypt',
                'Recharts',
              ].map((congNghe) => (
                <span
                  key={congNghe}
                  className="rounded-full border border-[#c5d7e6] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#08345c] shadow-sm transition hover:-translate-y-0.5 hover:border-[#004fad] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-200"
                >
                  {congNghe}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dải chân trang cuối */}
      <div className="border-t border-[#d3e0e8] bg-[#08345c] py-3.5 text-white dark:border-slate-800 dark:bg-[#051c33]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-sky-100">
            © 2026 PTIT ExamHub — Bài tập lớn cuối kỳ Lập trình Web (Đề tài 2)
          </p>
          <div className="flex items-center gap-4 text-[11px] font-semibold text-[#f4c758]">
            <span className="inline-flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" />
              Aggregation Pipeline
            </span>
            <span className="inline-flex items-center gap-1">
              <Award className="h-3.5 w-3.5" />
              Server-Side Grading
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
/*
 * [GHI CHÚ HÀM]: ChanTrang (LMS360 Two-Tier Ice-Blue EdTech Footer)
 * - Chức năng: Chân trang 2 tầng gồm nền xanh băng chuyển sắc trắng chia 3 cột thông tin và thanh bản quyền xanh navy đậm dưới cùng.
 * - Kiến thức áp dụng: HTML5 ngữ nghĩa (<footer>), Tailwind CSS Gradient & Responsive Grid, React Router Link.
 */
