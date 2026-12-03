import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Home,
  Navigation,
  Sparkles,
  Flame,
  UtensilsCrossed
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings, showToast, setCurrentView, featureFlags } = useStore();

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderOccasion, setSenderOccasion] = useState('Ăn vặt cùng bạn bè');
  const [senderPartySize, setSenderPartySize] = useState('2 - 4 người');
  const [senderMessage, setSenderMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim()) {
      showToast('Vui lòng nhập Họ tên và Số điện thoại để quán liên hệ!', 'error');
      return;
    }
    setIsSubmitted(true);
    showToast(
      featureFlags.canUseCart
        ? 'Cảm ơn bạn! Bummi sẽ liên hệ tư vấn & lên đơn trong 5 phút.'
        : 'Cảm ơn bạn! Bummi sẽ liên hệ tư vấn cho bạn trong 5 phút.',
      'success'
    );
  };

  return (
    <div className="container pt-2 sm:pt-3 pb-3 sm:pb-4 space-y-4 sm:space-y-5 animate-in fade-in duration-300">
      {/* 1. HERO BANNER */}
      <div className="rounded-[32px] sm:rounded-[36px] p-5 sm:p-10 bg-gradient-to-br from-orange-50/95 via-white/95 to-amber-50/80 border border-orange-200/80 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Breadcrumb */}
        <div className="relative z-10 flex items-center justify-start gap-2 text-xs font-semibold text-orange-800 mb-3 sm:mb-5">
          <button
            onClick={() => setCurrentView('store')}
            className="hover:underline flex items-center gap-1.5 text-slate-500 hover:text-orange-700 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-orange-900 font-bold">
            {featureFlags.canUseCart ? 'Liên Hệ & Đặt Bàn / Đặt Món' : 'Liên Hệ Bummi'}
          </span>
        </div>

        {/* Tiêu đề to căn giữa */}
        <div className="relative z-10 max-w-3xl mx-auto space-y-2.5 text-center flex flex-col items-center">
          <span className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[10.5px] font-black tracking-wider uppercase mx-auto border border-orange-200">
            <Flame className="w-3 h-3 text-orange-600" />
            {featureFlags.canUseCart ? (settings.address || 'Quận Cầu Giấy, TP. Hà Nội') : 'Quận Cầu Giấy, TP. Hà Nội'}
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight text-center">
            Liên Hệ Bummi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl text-center mx-auto">
            {featureFlags.canUseCart
              ? 'Chúng mình luôn sẵn sàng lắng nghe và chuẩn bị những phần ăn nóng hổi, thơm ngon nhất cho bạn. Ghé trực tiếp quán hoặc gửi yêu cầu để quán hỗ trợ lên đơn ngay nhé!'
              : 'Chúng mình luôn sẵn sàng lắng nghe và tư vấn thực đơn món ngon Bummi phù hợp nhất cho bạn. Liên hệ qua Hotline/Zalo hoặc gửi lời nhắn bên dưới nhé!'}
          </p>
        </div>
      </div>

      {/* 2. THREE MAIN BLOCKS IN 2 ROWS */}
      <div className="space-y-4 sm:space-y-5">
        {/* HÀNG 1: THÔNG TIN QUÁN & BẢN ĐỒ CHỈ ĐƯỜNG */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* KHỐI 1: THÔNG TIN QUÁN */}
          <div className="glass-panel p-5 sm:p-6 rounded-[28px] border border-orange-200/70 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                    {featureFlags.canUseCart ? 'Thông Tin Quán Ăn' : 'Thông Tin Bummi'}
                  </h3>
                  <p className="text-[10.5px] text-slate-400">
                    {featureFlags.canUseCart ? 'Trụ sở Bummi Cầu Giấy' : 'Lẩu, Mỳ Cay & Ăn Vặt Hà Nội'}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">
                      {featureFlags.canUseCart ? 'Địa chỉ cơ sở:' : 'Khu vực:'}
                    </strong>
                    <span className="text-slate-600 leading-relaxed font-medium">
                      {featureFlags.canUseCart ? (settings.address || 'Quận Cầu Giấy, TP. Hà Nội') : 'Quận Cầu Giấy, TP. Hà Nội'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">
                      {featureFlags.canUseCart ? 'Hotline & Zalo đặt món / giữ bàn:' : 'Hotline & Zalo tư vấn:'}
                    </strong>
                    <a href={`tel:${settings.hotline}`} className="text-orange-600 font-bold hover:underline">
                      {settings.hotline}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">Giờ hỗ trợ:</strong>
                    <span className="text-slate-600">
                      {featureFlags.canUseCart
                        ? `${settings.openingHours || '09:00 - 23:00'} (Cả tuần, ship đêm muộn)`
                        : `${settings.openingHours || '09:00 - 23:00'} (Cả tuần)`}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">Email hỗ trợ &amp; góp ý:</strong>
                    <span className="text-slate-600">anvatvv@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="p-3 rounded-2xl bg-orange-50/80 border border-orange-200/60 text-[11px] text-orange-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                <span>
                  {featureFlags.canUseCart
                    ? 'Giao nóng hỏa tốc 20 - 35 phút. Hộp giữ nhiệt chuyên dụng, tặng kèm kim chi & sốt bơ tỏi.'
                    : 'Thực đơn Lẩu Mini, Mỳ Cay 7 Cấp Độ & Mỳ Trộn Phô Mai chuẩn vị giới trẻ.'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${settings.hotline}`}
                  className="py-2.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Gọi Hotline</span>
                </a>
                <a
                  href={`https://zalo.me/${settings.hotline.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat Zalo</span>
                </a>
              </div>
            </div>
          </div>

          {/* KHỐI 2: BẢN ĐỒ KHU VỰC */}
          <div className="glass-panel p-5 sm:p-6 rounded-[28px] border border-orange-200/70 shadow-sm flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
                    <Navigation className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      {featureFlags.canUseCart ? 'Bản Đồ Chỉ Đường' : 'Khu Vực Hà Nội'}
                    </h3>
                    <p className="text-[10.5px] text-slate-400">
                      {featureFlags.canUseCart ? (settings.address || '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội') : 'Quận Cầu Giấy, TP. Hà Nội'}
                    </p>
                  </div>
                </div>

                <a
                  href={featureFlags.canUseCart ? 'https://maps.google.com/?q=105+Doan+Ke+Thien+Cau+Giay+Ha+Noi' : 'https://maps.google.com/?q=Cau+Giay,+Ha+Noi'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-[11px] font-bold flex items-center gap-1 transition-all"
                  title="Mở trên ứng dụng Google Maps"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Embed */}
              <div className="w-full h-56 sm:h-64 lg:h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative shadow-inner">
                <iframe
                  title={featureFlags.canUseCart ? 'Bản đồ chỉ đường 105 Doãn Kế Thiện' : 'Bản đồ khu vực Quận Cầu Giấy, Hà Nội'}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.8978580045437!2d105.7744319758784!3d21.03677278750247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313454b56839b369%3A0xe54ef99723ec0eb!2zMTA1IMSQb8OjbbiBL4bq_IFRoaeG7h24sIE1haSBE4buLY2gsIEPhuqd1IEdp4bqleSwgSMOgIE7hu5lp!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="pt-1">
              <p className="text-[11px] text-slate-500 text-center font-medium">
                {featureFlags.canUseCart
                  ? '📍 Gần các trường ĐH Quốc Gia, Ngoại Ngữ, Sư Phạm — Có chỗ để xe máy thoải mái'
                  : '📍 Khu vực Quận Cầu Giấy & lân cận tại Hà Nội'}
              </p>
            </div>
          </div>
        </div>

        {/* HÀNG 2: GỬI LỜI NHẮN & ĐẶT MÓN THEO COMBO */}
        <div className="glass-panel p-5 sm:p-7 rounded-[28px] border border-orange-200/70 shadow-sm">
          <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center shrink-0">
              <Send className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                {featureFlags.canUseCart ? 'Gửi Lời Nhắn & Đặt Tiệc / Đặt Món Theo Yêu Cầu' : 'Gửi Lời Nhắn Tư Vấn Thực Đơn & Bàn Quán'}
              </h3>
              <p className="text-[10.5px] text-slate-400">
                {featureFlags.canUseCart
                  ? 'Bếp sẽ liên hệ xác nhận đơn và điều chỉnh gia vị theo mong muốn trong 5 phút'
                  : 'Bummi sẽ liên hệ tư vấn thực đơn và hỗ trợ bạn trong 5 phút'}
              </p>
            </div>
          </div>

          {isSubmitted ? (
            <div className="py-8 text-center rounded-2xl bg-orange-50/90 border border-orange-200 space-y-2.5 animate-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-orange-600 text-white mx-auto flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-slate-900">Đã Gửi Yêu Cầu Thành Công!</h4>
              <p className="text-xs text-slate-600 px-4">
                Cảm ơn bạn <strong className="font-semibold">{senderName}</strong>. Quán sẽ gọi điện tư vấn qua số <strong className="font-semibold">{senderPhone}</strong> ngay.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setSenderName('');
                  setSenderPhone('');
                  setSenderMessage('');
                }}
                className="mt-2 text-xs text-orange-600 font-bold hover:underline cursor-pointer"
              >
                Gửi thêm yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                {/* Phần 1: Nhập thông tin */}
                <div className="lg:col-span-8 space-y-3">
                  {/* Hàng 1: Họ tên & SĐT */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Họ tên của bạn *</label>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="VD: Tuấn Anh"
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Số điện thoại *</label>
                      <input
                        type="tel"
                        required
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="VD: 0987654321"
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800 transition-all"
                      />
                    </div>
                  </div>

                  {/* Hàng 2: Dịp đặt món & Số lượng người */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        {featureFlags.canUseCart ? 'Dịp / Nhu cầu đặt món' : 'Dịp / Nhu cầu quan tâm'}
                      </label>
                      <select
                        value={senderOccasion}
                        onChange={(e) => setSenderOccasion(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold focus:outline-none cursor-pointer"
                      >
                        <option value="Ăn vặt cùng bạn bè">Ăn Vặt &amp; Tụ Tập Bạn Bè</option>
                        <option value="Bữa trưa văn phòng">Bữa Trưa / Ăn Xế Văn Phòng</option>
                        <option value="Tiệc sinh nhật / liên hoan">Tiệc Sinh Nhật / Liên Hoan Nhỏ</option>
                        <option value="Đêm muộn xem phim">Đêm Muộn Cày Phim / Chơi Game</option>
                        <option value="Khác">Nhu Cầu Khác</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Số lượng người ăn dự kiến</label>
                      <select
                        value={senderPartySize}
                        onChange={(e) => setSenderPartySize(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold focus:outline-none cursor-pointer"
                      >
                        <option value="1 người">1 Người</option>
                        <option value="2 - 4 người">2 - 4 Người</option>
                        <option value="5 - 8 người">5 - 8 Người</option>
                        <option value="Trên 8 người">Nhóm đông (Trên 8 người)</option>
                      </select>
                    </div>
                  </div>

                  {/* Hàng 3: Ghi chú món & cấp độ cay */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Ghi chú món ăn / Cấp độ cay / Topping thêm</label>
                    <textarea
                      rows={3}
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      placeholder={
                        featureFlags.canUseCart
                          ? 'VD: Cần 2 mỳ cay cấp 2 nhiều kim chi, 1 set lẩu mini tomyum ship lúc 18h30...'
                          : 'VD: Mình muốn hỏi thêm về thực đơn mỳ cay 7 cấp độ và các set lẩu mini của Bummi...'
                      }
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Phần 2: Thẻ thương hiệu */}
                <div className="lg:col-span-4 flex flex-col justify-between items-center text-center pt-2 lg:pt-0">
                  <div className="flex-1 flex flex-col items-center justify-center space-y-2 py-2">
                    <img
                      src="/bummi/bummi-logo.svg"
                      alt="Bummi"
                      className="h-14 w-auto object-contain"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-800">
                        {settings.name || 'Bummi'}
                      </p>
                      <p className="text-[11px] text-slate-400 max-w-[220px] leading-relaxed mx-auto">
                        {featureFlags.canUseCart
                          ? `${settings.address || 'Quận Cầu Giấy, TP. Hà Nội'} • Nấu nóng 100% khi có đơn • Ship hỏa tốc`
                          : 'Quận Cầu Giấy, TP. Hà Nội • Lẩu, Mỳ Cay, Ăn Vặt Bummi'}
                      </p>
                    </div>
                  </div>

                  <div className="w-full pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-xs shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Gửi Yêu Cầu Cho Quán</span>
                    </button>
                    <p className="text-[10px] text-slate-400 text-center mt-1.5">
                      ⚡ Bếp sẽ gọi hoặc nhắn Zalo xác nhận trong 5 phút
                    </p>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
