import React from 'react';
import { Sparkles, ChevronRight, PhoneCall, CheckCircle, Truck, Heart } from 'lucide-react';
import {
  FloralCornerTopLeft,
  FloralCornerTopRight,
  FloatingPetals
} from '../FloralHeroOrnaments';
import { ShopSettings, HeroBannerConfig } from '../../types';
import { useStore } from '../../context/StoreContext';

interface HeroBannerSectionProps {
  heroConfig: HeroBannerConfig;
  settings: ShopSettings;
  onExploreClick: () => void;
}

export const HeroBannerSection: React.FC<HeroBannerSectionProps> = ({
  heroConfig,
  settings,
  onExploreClick
}) => {
  const { featureFlags } = useStore();
  const isCatalogue = !featureFlags.canUseCart;
  const displaySubtitle = isCatalogue
    ? (heroConfig.subtitle || '').replace(/giao tận bàn trong 20-35 phút\.?/gi, 'thực đơn hấp dẫn phục vụ mỗi ngày tại Bummi.')
    : heroConfig.subtitle;
  const displayCtaText =
    isCatalogue && /đặt/i.test(heroConfig.ctaText || '')
      ? 'Khám Phá Thực Đơn 🥢'
      : heroConfig.ctaText;
  const displayCtaSecondary =
    isCatalogue && /đặt/i.test(heroConfig.ctaSecondaryText || '')
      ? 'Hotline Tư Vấn'
      : heroConfig.ctaSecondaryText;
  return (
    <section className="container pt-4 sm:pt-6">
      <div className="glass-panel p-6 sm:p-12 relative overflow-hidden bg-gradient-to-br from-white/95 via-sky-50/40 to-lime-50/30 backdrop-blur-2xl rounded-[32px] sm:rounded-[40px] border border-sky-100/80 shadow-[0_20px_50px_-15px_rgba(14,165,233,0.12),inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_0_24px_rgba(163,230,53,0.06)] text-center transition-all duration-300">
        {/* 1. ARTISTIC CORNER GRAPHICS - 2 LINH VẬT ĐẦU TRANG */}
        <FloralCornerTopLeft className="absolute top-1 left-1 sm:top-2 sm:left-2 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 z-0 opacity-95 transition-transform duration-500 hover:scale-110 pointer-events-none" />
        <FloralCornerTopRight className="absolute top-1 right-1 sm:top-2 sm:right-2 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 z-0 opacity-95 transition-transform duration-500 hover:scale-110 pointer-events-none" />

        {/* 2. GENTLE FLOATING ACCENTS */}
        <FloatingPetals />

        {/* 3. HERO CONTENT CONTAINER */}
        <div className="relative z-10 max-w-4xl lg:max-w-5xl mx-auto space-y-3 sm:space-y-4 pt-4 sm:pt-6">
          {/* Welcome Title Centered */}
          <div className="space-y-1.5 sm:space-y-2.5">
            <div className="text-sm sm:text-lg md:text-xl font-bold text-slate-700 tracking-tight flex items-center justify-center gap-2">
              <span className="text-amber-500/80 text-xs sm:text-sm">✦</span>
              <span>Chào Mừng Đến Với</span>
              <span className="text-amber-500/80 text-xs sm:text-sm">✦</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-normal leading-normal sm:leading-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 inline-block drop-shadow-xs px-2 py-1">
              Bummi
            </h1>

            {/* Subtitle / Slogan */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-slate-700 font-semibold text-xs sm:text-base md:text-lg tracking-wide pt-0.5">
              <span className="text-amber-500/80 text-xs sm:text-sm">❖ ❖ ❖</span>
              <span className="italic font-serif">Đậm Đà Chuẩn Vị • Ăn Vặt Cực Mê</span>
              <span className="text-amber-500/80 text-xs sm:text-sm">❖ ❖ ❖</span>
            </div>
          </div>

          {/* Badge Centered - Nhỏ gọn, đặt bên dưới tiêu đề hạ thấp tránh đè vào 2 góc trang */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/90 text-amber-900 text-[11px] sm:text-xs font-bold border border-amber-300/70 shadow-2xs mx-auto">
            <Sparkles className="w-3 h-3 text-orange-600 animate-pulse shrink-0" />
            <span className="truncate max-w-[280px] sm:max-w-md">{heroConfig.badge || 'Bummi • Món Ngon Giới Trẻ'}</span>
          </div>

          {/* Subtitle Centered */}
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto px-2">
            {displaySubtitle}
          </p>

          {/* Quick Hero Actions Centered */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onExploreClick}
              className="btn-primary text-xs py-3 px-6 rounded-2xl shadow-lg shadow-orange-700/20 flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer"
            >
              <span>{displayCtaText}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${settings.hotline}`}
              className="btn-secondary text-xs py-3 px-6 rounded-2xl border border-slate-300/80 hover:bg-white flex items-center gap-2 transition-transform hover:scale-105"
            >
              <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
              <span>{displayCtaSecondary}: {settings.hotline}</span>
            </a>
          </div>

          {/* 3 Key Trust Markers Centered */}
          <div className="pt-3 border-t border-amber-100/80 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[11px] sm:text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{isCatalogue ? 'Chế biến tươi ngon chuẩn vị mỗi ngày' : 'Chế biến nóng hổi 100% khi có đơn'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-orange-600 shrink-0" />
              <span>{isCatalogue ? 'Thực đơn Lẩu, Mỳ Cay & Ăn Vặt đa dạng' : 'Giao hỏa tốc 20P - 35P giữ trọn độ nóng giòn'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{isCatalogue ? 'Sốt bơ tỏi & kim chi công thức độc quyền' : 'Tặng kèm sốt bơ tỏi & kim chi giòn ngon'}</span>
            </div>
          </div>
        </div>

        {/* Subtle background ambient graphic decoration */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[550px] h-[320px] rounded-full bg-gradient-to-tr from-emerald-300/20 via-pink-200/15 to-transparent blur-3xl pointer-events-none" />
      </div>
    </section>
  );
};
