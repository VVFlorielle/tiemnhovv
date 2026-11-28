import React, { useState, useEffect, useRef } from 'react';
import { Home, Flower2 } from 'lucide-react';

function resolvePeerUrls(): { floralUrl: string; gatewayUrl: string } {
  const envFloral = (import.meta as any).env?.VITE_FLORAL_URL as string | undefined;
  const envGateway = (import.meta as any).env?.VITE_GATEWAY_URL as string | undefined;

  if (typeof window === 'undefined') {
    return {
      floralUrl: envFloral || '/tiem-hoa/',
      gatewayUrl: envGateway || '/',
    };
  }

  return {
    floralUrl: envFloral || `${window.location.origin}/tiem-hoa/`,
    gatewayUrl: envGateway || `${window.location.origin}/`,
  };
}

export const SmartFloatingSwitcher: React.FC = () => {
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const { floralUrl, gatewayUrl } = resolvePeerUrls();
  const [isActive, setIsActive] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const wakeUp = () => {
    setIsActive(true);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setIsActive(false);
    }, 3200);
  };

  useEffect(() => {
    if (isEmbedded) return;
    const handleScroll = () => {
      setIsActive(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isEmbedded]);

  if (isEmbedded) return null;

  return (
    <div
      onMouseEnter={wakeUp}
      onMouseLeave={() => setIsActive(false)}
      onTouchStart={wakeUp}
      aria-label="Chuyển nhanh giữa các trang V&V"
      className={`fixed left-0 top-[36%] lg:top-[230px] z-[65] flex flex-col items-center gap-1.5 transition-all duration-300 ease-out select-none ${
        isActive
          ? 'translate-x-2.5 opacity-100 scale-100'
          : '-translate-x-[74%] opacity-20 hover:translate-x-2.5 hover:opacity-100'
      }`}
    >
      <a
        href={gatewayUrl}
        onClick={(e) => {
          if (!isActive) {
            e.preventDefault();
            wakeUp();
          }
        }}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 backdrop-blur-md border border-orange-200/90 shadow-[0_6px_18px_rgba(234,88,12,0.18)] text-orange-800 hover:bg-orange-50 hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center p-1"
        title="Về Cổng Hệ Thống V&V"
      >
        <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span className="text-[7px] sm:text-[7.5px] font-bold leading-none mt-0.5 tracking-tight">
          Cổng
        </span>
      </a>

      <a
        href={floralUrl}
        onClick={(e) => {
          if (!isActive) {
            e.preventDefault();
            wakeUp();
          }
        }}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white border border-white/85 shadow-[0_8px_20px_rgba(5,150,105,0.32)] hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center p-1"
        title="Sang Tiệm Hoa V&V Florielle"
      >
        <Flower2 className="w-4 h-4 shrink-0" />
        <span className="text-[7px] sm:text-[8px] font-bold leading-none mt-0.5 tracking-tight">
          Hoa
        </span>
      </a>
    </div>
  );
};
