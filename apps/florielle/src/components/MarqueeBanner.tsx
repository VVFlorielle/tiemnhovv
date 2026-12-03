import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, Megaphone, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { PopupType } from './InfoPopups';

interface MarqueeBannerProps {
  onOpenPopup?: (type: PopupType) => void;
  isScrolled?: boolean;
}

const SHOWCASE_FALLBACK_MARQUEE = [
  {
    id: 'showcase-marq-1',
    tag: 'CỬA HÀNG',
    text: 'Thiết kế hoa nghệ thuật tại Hà Nội • Hoa tươi loại 1, hoa sáp thơm & hoa lụa cao cấp • Chụp ảnh duyệt mẫu thực tế',
    isEnabled: true,
    order: 1
  },
  {
    id: 'showcase-marq-2',
    tag: 'SHOWROOM',
    text: 'V&V Florielle mở cửa từ 06:30 - 21:30 hằng ngày • Lưu mẫu hoa yêu thích vào Bộ sưu tập & liên hệ tư vấn riêng',
    isEnabled: true,
    order: 2
  }
];

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({ onOpenPopup, isScrolled }) => {
  const { marqueeAnnouncements, featureFlags } = useStore();
  const [isBannerHidden, setIsBannerHidden] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('vvf_marquee_user_hidden') === '1';
    } catch {
      return false;
    }
  });

  const handleToggleBannerVisibility = () => {
    setIsBannerHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('vvf_marquee_user_hidden', next ? '1' : '0');
      } catch {
        // Safe ignore
      }
      return next;
    });
  };

  const enabledItems = marqueeAnnouncements.filter((item) => item.isEnabled);
  if (enabledItems.length === 0) return null;

  const filteredItems = enabledItems.filter((item) => {
    const combined = `${item.text || ''} ${item.tag || ''}`.toLowerCase();
    if (
      !featureFlags.canUseCart &&
      /vietqr|bill cọc|thanh toán|chuyển khoản|đặt đơn|đặt hàng|đặt hoa|đặt món|mua hàng|giao hỏa tốc|ship nóng|15 phút|20\s*-\s*35\s*phút/.test(combined)
    ) {
      return false;
    }
    if (
      !featureFlags.canUseVouchers &&
      /voucher|freeship|mã giảm|tích lũy điểm|đổi quà/.test(combined)
    ) {
      return false;
    }
    if (
      !featureFlags.canUseFlashSale &&
      /flash sale|giảm giá|khuyến mãi|ưu đãi|hot deal/.test(combined)
    ) {
      return false;
    }
    return true;
  });

  const activeItems =
    filteredItems.length > 0
      ? filteredItems
      : !featureFlags.canUseCart
      ? SHOWCASE_FALLBACK_MARQUEE
      : [];

  if (activeItems.length === 0) return null;

  if (isBannerHidden) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 select-none flex justify-end pointer-events-none">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleBannerVisibility();
          }}
          aria-label="Hiện thông báo chạy"
          title="Hiện lại thông báo chạy"
          className="pointer-events-auto relative z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 hover:bg-white backdrop-blur-md border border-slate-200/90 shadow-xs text-[11px] font-bold text-slate-700 hover:text-[#ee4d2d] transition-all cursor-pointer"
        >
          <Megaphone className="w-3 h-3 text-[#ee4d2d]" />
          <span>Hiện thông báo</span>
          <Eye className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 select-none transition-all duration-300">
      <div className={`relative rounded-2xl md:rounded-[22px] px-3.5 py-2 flex items-center gap-2 sm:gap-3 overflow-hidden transition-all duration-300 group ${
        isScrolled
          ? 'bg-white/40 backdrop-blur-md border border-white/45 shadow-none'
          : 'glass-nav-luminous'
      }`}>
        {/* Left Indicator Pill */}
        <div
          onClick={() => onOpenPopup && onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee')}
          className="relative z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#ee4d2d] to-[#f97316] text-white text-[11px] font-bold shadow-md shadow-orange-500/25 shrink-0 cursor-pointer hover:scale-105 transition-transform"
          title={featureFlags.canUseFlashSale ? 'Xem chi tiết các chương trình khuyến mãi' : 'Xem thông tin và cam kết chất lượng'}
        >
          <Megaphone className="w-3.5 h-3.5 animate-pulse text-amber-200" />
          <span className="hidden sm:inline">{featureFlags.canUseFlashSale ? 'ƯU ĐÃI & TIN NỔI BẬT' : 'TIN NỔI BẬT'}</span>
          <span className="sm:hidden">TIN MỚI</span>
        </div>

        {/* Marquee Ticker Track */}
        <div className="relative z-0 flex-1 min-w-0 overflow-hidden whitespace-nowrap mask-marquee pl-3 sm:pl-4">
          <div className="inline-flex items-center gap-8 animate-marquee group-hover:[animation-play-state:paused]">
            {activeItems.concat(activeItems).map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => {
                  if (featureFlags.canUseVouchers && (item.text.includes('FREESHIP30K') || item.text.includes('Voucher'))) {
                    if (onOpenPopup) onOpenPopup('voucher');
                  } else if (onOpenPopup) {
                    onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee');
                  }
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer hover:text-[#ee4d2d] transition-colors group/item"
              >
                {item.tag ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-orange-50 text-[#ee4d2d] border border-orange-200/90 shadow-2xs">
                    {item.tag}
                  </span>
                ) : (
                  <Sparkles className="w-3 h-3 text-[#ee4d2d] shrink-0" />
                )}
                <span className="group-hover/item:text-[#ee4d2d] transition-colors">{item.text}</span>
                <span className="text-[#ee4d2d] font-bold">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Click Actions: Chi tiết + Nút Ẩn */}
        <div className="relative z-20 flex items-center gap-1.5 shrink-0">
          {onOpenPopup && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee');
              }}
              className="hidden md:flex items-center gap-1 text-[11px] font-bold text-[#ee4d2d] hover:text-[#d73211] hover:underline cursor-pointer"
            >
              <span>Chi tiết</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleToggleBannerVisibility();
            }}
            aria-label="Ẩn thông báo chạy"
            title="Ẩn thông báo chạy"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100/90 hover:bg-slate-200 text-[10.5px] font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <EyeOff className="w-3 h-3" />
            <span className="hidden sm:inline">Ẩn</span>
          </button>
        </div>
      </div>
    </div>
  );
};
