import { useState, useEffect } from 'react';

export const useChongRungTimKiem = (giaTriGoc, doTreMs = 400) => {
  const [giaTriSauTre, setGiaTriSauTre] = useState(giaTriGoc);

  useEffect(() => {
    const maHenGio = window.setTimeout(() => {
      setGiaTriSauTre(giaTriGoc);
    }, doTreMs);

    return () => {
      window.clearTimeout(maHenGio);
    };
  }, [giaTriGoc, doTreMs]);

  return giaTriSauTre;
};
/*
 * [GHI CHÚ HÀM]: useChongRungTimKiem (Custom Hook)
 * - Chức năng: Trì hoãn cập nhật từ khóa tìm kiếm (Debounce) giúp tránh gửi API liên tục sau mỗi phím gõ của người dùng.
 * - Kiến thức áp dụng: Custom React Hook, useState, useEffect kết hợp cleanup function (clearTimeout) chống rò rỉ timer.
 */
