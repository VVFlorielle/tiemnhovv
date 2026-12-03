import React from 'react';
import { useStore } from '../context/StoreContext';
import { Sparkles, Megaphone, Tag, ChevronRight } from 'lucide-react';
import { PopupType } from './InfoPopups';

interface MarqueeBannerProps {
  onOpenPopup?: (type: PopupType) => void;
  isScrolled?: boolean;
}

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({ onOpenPopup, isScrolled }) => {
  const { marqueeAnnouncements, featureFlags } = useStore();

  const activeItems = marqueeAnnouncements.filter((item) => {
    if (!item.isEnabled) return false;
    const text = (item.text || '').toLowerCase();
    const tag = (item.tag || '').toLowerCase();
    if (!featureFlags.canUseCart && /vietqr|bill cọc|thanh toán|chuyển khoản|đặt đơn/.test(text + ' ' + tag)) {
      return false;
    }
    if (!featureFlags.canUseVouchers && /voucher|freeship30k|freeship15k|mã giảm/.test(text + ' ' + tag)) {
      return false;
    }
    if (!featureFlags.canUseFlashSale && /flash sale|giảm giá|khuyến mãi|ưu đãi/.test(tag)) {
      return false;
    }
    return true;
  });

  if (activeItems.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 select-none transition-all duration-300">
      <div className={`rounded-2xl md:rounded-[22px] px-3.5 py-2 flex items-center gap-2.5 sm:gap-3.5 overflow-hidden transition-all duration-300 group ${
        isScrolled
          ? 'bg-white/40 backdrop-blur-md border border-white/45 shadow-none'
          : 'glass-nav-luminous'
      }`}>
        {/* Left Indicator Pill */}
        <div
          onClick={() => onOpenPopup && onOpenPopup(featureFlags.canUseFlashSale ? 'promotions' : 'guarantee')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#ee4d2d] to-[#f97316] text-white text-[11px] font-bold shadow-md shadow-orange-500/25 shrink-0 cursor-pointer hover:scale-105 transition-transform"
          title={featureFlags.canUseFlashSale ? 'Xem chi tiết các chương trình khuyến mãi' : 'Xem thông tin và cam kết chất lượng'}
        >
          <Megaphone className="w-3.5 h-3.5 animate-pulse text-amber-200" />
          <span className="hidden sm:inline">{featureFlags.canUseFlashSale ? 'ƯU ĐÃI & TIN NỔI BẬT' : 'TIN NỔI BẬT'}</span>
          <span className="sm:hidden">TIN MỚI</span>
        </div>

        {/* Marquee Ticker Track */}
        <div className="relative flex-1 overflow-hidden whitespace-nowrap mask-marquee pl-3 sm:pl-4">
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

        {/* Right Click Action */}
        {onOpenPopup && (
          <button
            onClick={() => onOpenPopup('promotions')}
            className="hidden md:flex items-center gap-1 text-[11px] font-bold text-[#ee4d2d] hover:text-[#d73211] shrink-0 hover:underline"
          >
            <span>Chi tiết</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
