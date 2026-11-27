import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import { getStoreGatewayConfigs, StoreGatewayConfig } from './config/brandRoutes';
import { LivePreviewWindow } from './components/LivePreviewWindow';
import { BrandWatermarkBackdrop } from './components/BrandWatermarkBackdrop';

export default function App() {
  const stores = useMemo(() => getStoreGatewayConfigs(), []);
  const [transitioningStore, setTransitioningStore] = useState<StoreGatewayConfig | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const resetOverlay = () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      setTransitioningStore(null);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        setTransitioningStore(null);
      }
    };

    window.addEventListener('pageshow', resetOverlay);
    window.addEventListener('pagehide', resetOverlay);
    window.addEventListener('popstate', resetOverlay);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('pageshow', resetOverlay);
      window.removeEventListener('pagehide', resetOverlay);
      window.removeEventListener('popstate', resetOverlay);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleEnterStore = (store: StoreGatewayConfig) => {
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    setTransitioningStore(store);
    navTimerRef.current = setTimeout(() => {
      window.location.assign(store.targetUrl);
    }, 220);

    // Fallback: tự tắt màn chờ nếu trình duyệt giữ trang hoặc khôi phục từ bfcache
    resetTimerRef.current = setTimeout(() => {
      setTransitioningStore(null);
    }, 1800);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900">
      {/* Nền pastel dịu nhẹ ban đầu + Icon minh họa Hoa & Ẩm thực 2 bên */}
      <BrandWatermarkBackdrop />

      {/* 1. Header Tối Giản: Logo Trái • Tiêu Đề Căn Giữa • Hotline Phải */}
      <header className="sticky top-2 sm:top-3 z-40 px-2 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto gateway-glass-nav rounded-2xl sm:rounded-full px-2.5 sm:px-5 py-1.5 sm:py-2.5 grid grid-cols-[auto_1fr_auto] items-center gap-1.5 sm:gap-3 pointer-events-auto">
          <div className="flex items-center shrink-0">
            <img
              src="/logo-vvflorielle-horizontal.webp"
              alt="Hệ Thống Dịch Vụ V&V"
              className="h-5 min-[400px]:h-6 sm:h-9 w-auto max-w-[74px] min-[400px]:max-w-[92px] sm:max-w-[156px] object-contain"
            />
          </div>

          <div className="text-center min-w-0 px-0.5">
            <span className="font-extrabold text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-base text-slate-900 tracking-tight whitespace-nowrap block">
              Hệ Thống Dịch Vụ V&amp;V
            </span>
          </div>

          <a
            href="tel:0906721442"
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-4 py-1 sm:py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-[10px] sm:text-xs font-bold shadow-sm transition-colors active:scale-95 shrink-0"
          >
            <Phone className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-300 shrink-0" />
            <span>0906.721.442</span>
          </a>
        </div>
      </header>

      {/* 2. Nội Dung Chính: Mobile & Tablet xếp 1 cột dọc rõ ràng • Desktop xếp 2 cột song song */}
      <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 sm:pt-6 lg:pt-7 pb-3 flex flex-col gap-4 sm:gap-5 lg:gap-6">
        {/* Chào mừng & Giới thiệu ngắn gọn */}
        <section className="text-center max-w-4xl mx-auto space-y-1.5 px-1">
          <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-slate-900 tracking-wide leading-tight">
            Chào Mừng Đến Với{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-teal-600 to-orange-600 bg-clip-text text-transparent">
              Hệ Thống Dịch Vụ V&amp;V
            </span>
          </h1>
          <p className="text-xs sm:text-sm lg:text-[15px] text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Chọn không gian bạn muốn ghé thăm: hoa nghệ thuật tinh tế tại V&amp;V Florielle hoặc món ngon nóng hổi tại Quán Ăn Vặt VV.
          </p>
        </section>

        {/* Phương án 1: Mobile & Tablet 1 cột dọc (rộng rõ dễ xem) • Desktop >= 1024px 2 cột song song */}
        <section
          aria-label="Chọn cửa hàng thuộc Hệ Thống Dịch Vụ V&V"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-7 max-w-[540px] lg:max-w-none w-full mx-auto items-start"
        >
          {stores.map((store) => (
            <LivePreviewWindow key={store.id} store={store} onEnterStore={handleEnterStore} />
          ))}
        </section>
      </main>

      {/* 3. Footer Tối Giản */}
      <footer className="py-3 px-3 text-center text-[11px] sm:text-xs text-slate-600">
        <span className="font-semibold text-slate-700">© 2026 Hệ Thống Dịch Vụ V&amp;V</span>
      </footer>

      {/* Transition Overlay (Logo giữ nguyên tỷ lệ, không cắt lẹm) */}
      {transitioningStore && (
        <div className="fixed inset-0 z-[9999] bg-white/90 backdrop-blur-md portal-transition-overlay flex flex-col items-center justify-center gap-3 px-4">
          <img
            src="/logo-vvflorielle-horizontal.webp"
            alt={transitioningStore.brandName}
            className="h-14 sm:h-16 w-auto max-w-[220px] object-contain"
          />
          <p className="text-xs sm:text-sm font-extrabold text-slate-900">
            Đang mở {transitioningStore.brandName}...
          </p>
        </div>
      )}
    </div>
  );
}
