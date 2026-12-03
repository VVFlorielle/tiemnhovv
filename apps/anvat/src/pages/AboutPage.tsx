import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Truck,
  Award,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Home,
  Flame,
  UtensilsCrossed
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, setCurrentView, featureFlags } = useStore();
  const displayAddress = featureFlags.canUseCart
    ? settings.address || 'Quận Cầu Giấy, TP. Hà Nội'
    : 'Quận Cầu Giấy, TP. Hà Nội';

  return (
    <div className="container pt-2 sm:pt-3 pb-3 space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. HERO BANNER */}
      <div className="rounded-[36px] p-6 sm:p-10 bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-rose-50/80 border border-orange-200/80 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

        {/* Breadcrumb */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-orange-800 mb-4 sm:mb-6">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 hover:text-orange-700 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-orange-900 font-bold">Về Bummi</span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-3.5 text-center flex flex-col items-center">
          <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 text-[11px] font-black tracking-wider uppercase mx-auto border border-orange-200">
            <Flame className="w-3.5 h-3.5 text-orange-600" />
            Món Ngon Giới Trẻ • Đậm Đà Chuẩn Vị
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight text-center">
            Thiên Đường Ăn Vặt & Món Hot Trend <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700">
              Bummi
            </span>
          </h1>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed text-center max-w-2xl mx-auto">
            Tại khu vực <strong className="text-slate-900">{displayAddress}</strong>, {settings.name} mang đến bộ sưu tập các món ăn đường phố được yêu thích nhất: mỳ cay 7 cấp độ, mỳ trộn phô mai béo ngậy, lẩu mini nóng hổi và đồ chiên giòn rụm!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setCurrentView('catalog')}
              className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-lg shadow-orange-600/25 transition-all cursor-pointer"
            >
              Xem Toàn Bộ Thực Đơn →
            </button>
            <button
              onClick={() => setCurrentView('contact')}
              className="px-6 py-3 rounded-2xl bg-white hover:bg-orange-50 text-orange-900 font-extrabold text-xs border border-orange-300 shadow-sm transition-all cursor-pointer"
            >
              {featureFlags.canUseCart ? 'Liên Hệ & Chỉ Đường' : 'Liên Hệ Bummi'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. CÂU CHUYỆN THƯƠNG HIỆU & SỨ MỆNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-orange-200/70 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center shadow-md">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Câu Chuyện Của Bummi</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Khởi nguồn từ niềm đam mê các món ăn đường phố đậm đà và không khí vui tươi rôm rả của tuổi trẻ, Bummi được tạo ra để biến mỗi buổi tụ tập bạn bè, mỗi bữa xế chiều hay đêm muộn xem phim trở nên trọn vẹn và đã miệng hơn bao giờ hết.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Từng tô mỳ cay xì xụp sôi sục, từng đĩa mỳ trộn thơm lừng sốt trứng muối phô mai, hay set lẩu mini đầy ắp topping bò Mỹ, viên thả lẩu và nấm kim châm — tất cả đều được chế biến tỉ mỉ theo công thức đặc trưng của Bummi!
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-[32px] border border-orange-200/70 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shadow-md">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Sứ Mệnh Ẩm Thực &amp; Cam Kết</h2>
          <div className="space-y-3 pt-1">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">Nguyên Liệu Tươi Sạch Hàng Ngày</h4>
                <p className="text-[11px] text-slate-500">Thịt bò Mỹ, hải sản tươi, rau nấm và topping nhập mới mỗi ngày, nói không với hàng đông lạnh tồn đọng.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">
                  {featureFlags.canUseCart ? 'Nấu Nóng Khi Khách Đặt' : 'Chế Biến Chuẩn Vị'}
                </h4>
                <p className="text-[11px] text-slate-500">
                  {featureFlags.canUseCart
                    ? 'Không nấu trước, bếp chỉ bật lửa khi nhận đơn để đảm bảo mỳ dai ngon, đồ chiên giòn rụm và lẩu sôi sục.'
                    : 'Đảm bảo sợi mỳ dai ngon, đồ chiên giòn rụm và nước dùng lẩu Tomyum & Kim chi đậm đà.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-slate-800">Đóng Gói Sạch Sẽ &amp; Tiện Lợi</h4>
                <p className="text-[11px] text-slate-500">Hộp giấy giữ nhiệt sạch sẽ, nước dùng lẩu tách riêng biệt, kèm đầy đủ sốt chấm đặc biệt của Bummi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 4 CAM KẾT VÀNG TẠI BUMMI */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-6 space-y-1">
          <span className="text-xs font-bold text-orange-700 uppercase tracking-widest">Tiêu Chuẩn Chất Lượng Bummi</span>
          <h3 className="text-xl sm:text-3xl font-black text-slate-900">4 Cam Kết Vàng Với Bạn Trẻ</h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-orange-100 text-orange-800 mx-auto flex items-center justify-center shadow-xs">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">Đậm Đà Chuẩn Vị</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              Nước dùng ninh xương hầm 8 tiếng, sốt trộn công thức độc quyền béo ngậy vừa miệng.
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-100 text-amber-800 mx-auto flex items-center justify-center shadow-xs">
              <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Giao Nhanh 20-35 Phút' : 'Thực Đơn Đa Dạng'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Ship nóng hổi tận tay, đồ ăn đến nơi vẫn bốc khói nghi ngút và giòn tan.'
                : 'Đầy đủ Lẩu mini, Mỳ cay 7 cấp độ, Mỳ trộn phô mai và đồ ăn vặt hot trend.'}
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-rose-100 text-rose-800 mx-auto flex items-center justify-center shadow-xs">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">Cấp Độ Cay Linh Hoạt</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              Tùy chỉnh từ Cấp 0 (không cay) đến Cấp 7 (thách thức bùng nổ vị giác) theo sở thích.
            </p>
          </div>

          <div className="glass-card p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/80 shadow-sm text-center space-y-1.5 sm:space-y-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Đổi Món / Hoàn Tiền' : 'An Toàn Vệ Sinh'}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Nếu món giao thiếu topping, nguội lạnh hoặc nhầm cấp độ cay, quán đổi mới hoặc hoàn tiền ngay.'
                : 'Nguyên liệu tuyển chọn tươi sạch mỗi ngày, quy trình chế biến sạch sẽ an toàn.'}
            </p>
          </div>
        </div>
      </div>

      {/* 4. KHU VỰC & LIÊN HỆ BUMMI */}
      <div className="rounded-[32px] p-6 sm:p-8 bg-gradient-to-br from-orange-50/90 via-white/95 to-amber-50/90 border border-orange-200/90 shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-lg text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/90 text-orange-900 text-xs font-bold border border-orange-300/80 shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-orange-700" />
            <span>{featureFlags.canUseCart ? 'Ghé Thăm Bummi' : 'Thông Tin & Khu Vực Hà Nội'}</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900">
            {displayAddress}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {featureFlags.canUseCart ? (
              <>
                Quán mở cửa phục vụ từ <strong className="text-orange-900">09:30 đến 23:30</strong> hàng ngày (kể cả cuối tuần &amp; ngày lễ). Có chỗ ngồi điều hòa mát lạnh và bãi gửi xe máy miễn phí!
              </>
            ) : (
              <>
                Thời gian hỗ trợ từ <strong className="text-orange-900">09:00 đến 23:00</strong> hằng ngày tại khu vực Hà Nội. Bạn có thể lưu món yêu thích vào Bộ sưu tập hoặc liên hệ qua Hotline/Zalo!
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
          <a
            href={`tel:${settings.hotline}`}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white font-extrabold text-xs shadow-md shadow-orange-600/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/40 backdrop-blur-md cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Gọi Hotline: {settings.hotline}</span>
          </a>
          <button
            onClick={() => setCurrentView('contact')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/90 hover:bg-white text-slate-900 hover:text-orange-800 font-bold text-xs border border-orange-200 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            {featureFlags.canUseCart ? 'Xem Bản Đồ Chỉ Đường →' : 'Trang Liên Hệ →'}
          </button>
        </div>
      </div>
    </div>
  );
};
