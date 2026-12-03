import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Flame,
  UtensilsCrossed,
  Truck,
  Heart,
  PhoneCall,
  MapPin,
  Sparkles,
  Users
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface StoryModalProps {
  onClose: () => void;
}

// 1. Guarantee Modal Content
export const GuaranteeModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { featureFlags } = useStore();
  return (
    <div className="space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-md shadow-orange-600/10 border border-orange-200/50 shrink-0">
        <ShieldCheck className="w-6 h-6" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">Cam Kết Món Ngon Nóng Hổi 100%</h3>
        <p className="text-xs text-slate-500 mt-1">Tiêu chuẩn chất lượng &amp; an toàn thực phẩm tại Bummi Hà Nội</p>
      </div>
      <div className="space-y-3 text-xs text-slate-600 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/60 leading-relaxed">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
          <span>
            <strong>Chế biến tươi ngon:</strong> Món ăn chế biến mới chuẩn vị để đảm bảo mỳ dai ngon, đồ chiên giòn rụm và lẩu thơm nóng.
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
          <span>
            <strong>Nguyên liệu chuẩn sạch:</strong> Bò Mỹ, nấm kim châm, hải sản tươi và topping nhập mới mỗi ngày, nói không với hàng đông lạnh ôi thiu.
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
          <span>
            {featureFlags.canUseCart ? (
              <>
                <strong>Bảo hành đổi món 100%:</strong> Nếu món ăn bị giao nhầm, thiếu món hoặc nguội lạnh do thời tiết, quán đổi mới hoặc hoàn tiền ngay trong 30 phút.
              </>
            ) : (
              <>
                <strong>Công thức sốt độc quyền:</strong> Nước dùng lẩu Tomyum &amp; Kim chi hầm nhiều giờ, kết hợp sốt bơ tỏi béo ngậy đặc trưng của Bummi.
              </>
            )}
          </span>
        </div>
      </div>
      <button onClick={onClose} className="btn-primary w-full text-xs py-2.5 rounded-xl shadow-md cursor-pointer">
        {featureFlags.canUseCart ? 'Đã hiểu & Tiếp tục đặt món' : 'Đã hiểu & Tiếp tục xem thực đơn'}
      </button>
    </div>
  );
};

// 2. Locations Modal Content
export const LocationsModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, featureFlags } = useStore();

  return (
    <div className="space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-md shadow-orange-600/10 border border-orange-200/50 shrink-0">
        <MapPin className="w-6 h-6" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">
          {featureFlags.canUseCart ? 'Cơ Sở Quán & Hotline Đặt Món' : 'Khu Vực & Hotline Tư Vấn Bummi'}
        </h3>
        <p className="text-xs text-slate-500 mt-1">Bummi hân hạnh được hỗ trợ bạn tại Hà Nội</p>
      </div>
      <div className="space-y-3 text-xs text-slate-700 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/60">
        <div className="space-y-1 pb-2 border-b border-slate-200">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            {featureFlags.canUseCart ? 'Cơ Sở Cầu Giấy (Điểm hẹn giới trẻ)' : 'Khu vực Cầu Giấy, Hà Nội'}
          </div>
          <p className="text-slate-600 text-xs font-medium">
            {featureFlags.canUseCart ? settings.address : 'Quận Cầu Giấy, TP. Hà Nội'}
          </p>
          <p className="text-slate-500 text-[11px]">Giờ hỗ trợ: {settings.openingHours || '09:00 - 23:00'}</p>
          {featureFlags.canUseCart && (
          <p className="text-slate-500 text-[11px]">
            Giao hỏa tốc 20 - 35 phút tận cửa phòng trọ, ký túc xá, nhà riêng &amp; văn phòng
          </p>
          )}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-slate-500">
            {featureFlags.canUseCart ? 'Hotline / Zalo đặt món 24/7:' : 'Hotline / Zalo tư vấn:'}
          </span>
          <a href={`tel:${settings.hotline}`} className="font-bold text-orange-600 hover:underline">
            {settings.hotline}
          </a>
        </div>
      </div>
      <a
        href={`tel:${settings.hotline}`}
        className="btn-primary w-full text-xs py-2.5 flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer"
      >
        <PhoneCall className="w-4 h-4" />
        <span>{featureFlags.canUseCart ? `Gọi đặt món ngay: ${settings.hotline}` : `Gọi tư vấn ngay: ${settings.hotline}`}</span>
      </a>
    </div>
  );
};

// 3. Services Modal Content
export const ServicesModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, setCurrentView, featureFlags } = useStore();

  return (
    <div className="space-y-5">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-black uppercase tracking-widest text-orange-700 bg-orange-100 px-3 py-0.5 rounded-full">
          Bummi Hà Nội
        </span>
        <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
          Món Ngon Giới Trẻ &amp; Ẩm Thực Bummi
        </h3>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          {featureFlags.canUseCart ? settings.address : 'Quận Cầu Giấy, TP. Hà Nội'} • Đáp ứng trọn vẹn mọi buổi tụ tập bạn bè
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Card 1 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-orange-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Món Ăn Hot Trend Chuẩn Vị</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {featureFlags.canUseCart
                ? 'Mỳ cay 7 cấp độ, mỳ trộn bơ tỏi phô mai, lẩu mini bò Mỹ mang về nấu nóng 100% ngay khi nhận đơn.'
                : 'Mỳ cay 7 cấp độ, mỳ trộn bơ tỏi phô mai, lẩu mini bò Mỹ thơm ngon chuẩn vị.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setCurrentView('catalog');
            }}
            className="w-full py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Xem Toàn Bộ Thực Đơn →
          </button>
        </div>

        {/* Card 2 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-amber-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">
              {featureFlags.canUseCart ? 'Đặt Combo Theo Yêu Cầu' : 'Tư Vấn Thực Đơn & Khẩu Vị'}
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Tùy chỉnh cấp độ cay, chọn topping và khẩu phần phù hợp theo đúng sở thích riêng của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              if (!featureFlags.canUseCart) {
                setCurrentView('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
              }
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-custom-design-modal'));
              }, 50);
            }}
            className="w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            {featureFlags.canUseCart ? 'Gửi Yêu Cầu Cho Bếp →' : 'Liên Hệ Bummi →'}
          </button>
        </div>

        {/* Card 3 */}
        {featureFlags.canUseCart && (
        <div className="p-4 rounded-2xl bg-white/95 border border-sky-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Giao Nóng Hỏa Tốc (20-35P)</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Hộp giữ nhiệt chuyên dụng giữ trọn độ sôi nóng, giòn rụm của đồ chiên và độ dai ngon của sợi mỳ.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-shipping-modal'));
              }, 50);
            }}
            className="w-full py-2 px-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Bảng Giá Cước Ship →
          </button>
        </div>
        )}

        {/* Card 4 */}
        <div className="p-4 rounded-2xl bg-white/95 border border-rose-200/80 shadow-xs flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900">Đặt Tiệc Sinh Nhật &amp; Nhóm Bạn</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Nhận chuẩn bị combo tiệc liên hoan, sinh nhật cho nhóm 5 - 20 người với mức giá trợ giá cực hấp dẫn.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent('open-wedding-event-modal'));
              }, 50);
            }}
            className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold transition-colors text-center cursor-pointer"
          >
            Gói Tiệc &amp; Liên Hoan →
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. About Us Modal Content
export const AboutUsModalContent: React.FC<StoryModalProps> = ({ onClose }) => {
  const { settings, setCurrentView } = useStore();

  return (
    <div className="space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-md border border-orange-200 shrink-0">
        <Flame className="w-6 h-6" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-base text-slate-900 tracking-tight">Về Bummi</h3>
        <p className="text-xs text-slate-500 mt-1">{settings.address}</p>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed text-center">
        Bummi tự hào là điểm hẹn ẩm thực đường phố hot trend dành cho giới trẻ Hà Nội. Chuyên phục vụ mỳ cay 7 cấp độ, mỳ trộn phô mai, lẩu mini mang về và đồ ăn vặt chiên giòn, chế biến nóng hổi ngay khi nhận đơn!
      </p>
      <button
        type="button"
        onClick={() => {
          onClose();
          setCurrentView('about');
        }}
        className="btn-primary w-full text-xs py-2.5 rounded-xl shadow-md cursor-pointer"
      >
        Xem Trang Giới Thiệu Đầy Đủ →
      </button>
    </div>
  );
};
