import React from 'react';
import {
  Flower,
  Flower2,
  Leaf,
  Sprout,
  Sparkles,
  Heart,
  UtensilsCrossed,
  Flame,
  Coffee,
  CupSoda,
  Soup,
  Pizza,
  Cookie,
} from 'lucide-react';

export const BrandWatermarkBackdrop: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Lớp ánh sáng pastel dịu nhẹ ban đầu */}
      <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-emerald-200/35 blur-3xl" />
      <div className="absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full bg-orange-200/35 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-[480px] h-[480px] rounded-full bg-rose-200/25 blur-3xl" />

      {/* === DESKTOP (>= 1024px): Lề Trái Hoa & Lá • Lề Phải Ẩm Thực & Đồ Uống (Tất cả đều màu pastel nhẹ, tách khỏi chữ trung tâm) === */}
      <div className="hidden lg:block absolute inset-0">
        {/* Bên Trái: Họa tiết Hoa Nghệ Thuật (V&V Florielle) */}
        <Flower2 strokeWidth={1.5} className="absolute top-[13%] left-[2%] w-12 h-12 text-emerald-600 opacity-20 -rotate-12" />
        <Leaf strokeWidth={1.5} className="absolute top-[25%] left-[5%] w-9 h-9 text-teal-600 opacity-20 rotate-12" />
        <Flower strokeWidth={1.5} className="absolute top-[39%] left-[1.5%] w-14 h-14 text-rose-500 opacity-20 rotate-12" />
        <Sparkles strokeWidth={1.5} className="absolute top-[53%] left-[5.5%] w-8 h-8 text-emerald-500 opacity-20 -rotate-6" />
        <Sprout strokeWidth={1.5} className="absolute top-[65%] left-[2%] w-11 h-11 text-emerald-600 opacity-20 rotate-12" />
        <Heart strokeWidth={1.5} className="absolute top-[79%] left-[4.8%] w-9 h-9 text-rose-400 opacity-20 -rotate-12" />
        <Flower2 strokeWidth={1.5} className="absolute bottom-[4%] left-[15%] w-10 h-10 text-rose-500 opacity-15 rotate-12" />
        <Leaf strokeWidth={1.5} className="absolute top-[15%] left-[14%] w-8 h-8 text-emerald-600 opacity-15 -rotate-45" />
        <Sprout strokeWidth={1.5} className="absolute bottom-[4%] left-[34%] w-9 h-9 text-teal-600 opacity-15 -rotate-12" />

        {/* Bên Phải: Họa tiết Ẩm Thực & Đồ Ăn Vặt (Quán Ăn Vặt VV) */}
        <Flame strokeWidth={1.5} className="absolute top-[13%] right-[2.5%] w-12 h-12 text-orange-500 opacity-20 rotate-12" />
        <Soup strokeWidth={1.5} className="absolute top-[25%] right-[5%] w-11 h-11 text-amber-600 opacity-20 -rotate-12" />
        <CupSoda strokeWidth={1.5} className="absolute top-[39%] right-[1.8%] w-12 h-12 text-orange-500 opacity-20 rotate-12" />
        <UtensilsCrossed strokeWidth={1.5} className="absolute top-[53%] right-[5.5%] w-9 h-9 text-amber-600 opacity-20 -rotate-12" />
        <Pizza strokeWidth={1.5} className="absolute top-[66%] right-[2%] w-12 h-12 text-orange-500 opacity-20 -rotate-12" />
        <Cookie strokeWidth={1.5} className="absolute top-[79%] right-[5%] w-9 h-9 text-amber-600 opacity-20 rotate-12" />
        <Coffee strokeWidth={1.5} className="absolute bottom-[4%] right-[15%] w-10 h-10 text-orange-500 opacity-15 -rotate-12" />
        <Flame strokeWidth={1.5} className="absolute top-[15%] right-[14%] w-8 h-8 text-amber-500 opacity-15 rotate-12" />
        <CupSoda strokeWidth={1.5} className="absolute bottom-[4%] right-[34%] w-9 h-9 text-amber-600 opacity-15 rotate-12" />
      </div>

      {/* === MOBILE & TABLET (< 1024px): Tầng Trên Hoa & Lá • Tầng Dưới Đồ Ăn & Đồ Uống === */}
      <div className="lg:hidden absolute inset-0">
        {/* Khu vực trên (quanh thẻ V&V Florielle) */}
        <Flower2 strokeWidth={1.5} className="absolute top-[10%] left-[2%] w-8 h-8 sm:w-12 sm:h-12 text-emerald-600 opacity-20 -rotate-12" />
        <Leaf strokeWidth={1.5} className="absolute top-[14%] right-[2.5%] w-8 h-8 sm:w-11 sm:h-11 text-emerald-600 opacity-20 rotate-12" />
        <Flower strokeWidth={1.5} className="absolute top-[29%] left-[1.5%] w-9 h-9 sm:w-12 sm:h-12 text-rose-500 opacity-20 rotate-12" />
        <Sprout strokeWidth={1.5} className="absolute top-[34%] right-[2%] w-9 h-9 sm:w-11 sm:h-11 text-teal-600 opacity-20 -rotate-12" />
        <Heart strokeWidth={1.5} className="absolute top-[45%] left-[3%] w-7 h-7 sm:w-9 sm:h-9 text-rose-400 opacity-20 -rotate-12" />

        {/* Khu vực dưới (quanh thẻ Quán Ăn Vặt VV) */}
        <Flame strokeWidth={1.5} className="absolute top-[56%] right-[2%] w-9 h-9 sm:w-12 sm:h-12 text-orange-500 opacity-20 rotate-12" />
        <Soup strokeWidth={1.5} className="absolute top-[64%] left-[2%] w-9 h-9 sm:w-12 sm:h-12 text-amber-600 opacity-20 -rotate-12" />
        <CupSoda strokeWidth={1.5} className="absolute top-[75%] right-[2%] w-9 h-9 sm:w-12 sm:h-12 text-orange-500 opacity-20 -rotate-12" />
        <Pizza strokeWidth={1.5} className="absolute bottom-[9%] left-[2.5%] w-9 h-9 sm:w-11 sm:h-11 text-orange-500 opacity-20 rotate-12" />
        <UtensilsCrossed strokeWidth={1.5} className="absolute bottom-[4%] right-[4%] w-8 h-8 sm:w-10 sm:h-10 text-amber-600 opacity-20 -rotate-12" />
      </div>
    </div>
  );
};
