import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Truck,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Clock,
  Sparkles,
  Banknote,
  Lock,
  UtensilsCrossed,
  UserCheck
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface StorePolicyModalProps {
  onClose: () => void;
}

export const StorePolicyModal: React.FC<StorePolicyModalProps> = ({ onClose }) => {
  const { settings, featureFlags } = useStore();
  const [activeTab, setActiveTab] = useState<'purchase' | 'privacy'>(
    featureFlags.canUseCart ? 'purchase' : 'privacy'
  );
  const currentTab = featureFlags.canUseCart ? activeTab : 'privacy';

  return (
    <div className="space-y-4 max-h-[85vh] overflow-y-auto pr-1 no-scrollbar text-slate-700">
      {/* Header Banner */}
      <div className="text-center space-y-1">
        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center mx-auto mb-1.5 shadow-sm border border-orange-200 shrink-0">
          <UtensilsCrossed className="w-6 h-6" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-50 text-orange-800 text-[10.5px] font-bold border border-orange-200">
          <Sparkles className="w-3 h-3 text-orange-600" />
          <span>Bummi - Chính Sách Phục Vụ</span>
          <span className="text-slate-300">•</span>
          <span>Áp dụng từ 2026</span>
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
          {featureFlags.canUseCart ? 'Chính Sách Giao Nhận & Bảo Mật Thông Tin' : 'Chính Sách Bảo Mật Thông Tin Khách Hàng'}
        </h3>
        <p className="text-xs text-slate-500 max-w-lg mx-auto">
          {featureFlags.canUseCart
            ? 'Quy định chính thức nhằm đảm bảo món ăn thơm ngon, giao nóng giòn hỏa tốc và bảo mật thông tin thực khách tại '
            : 'Cam kết minh bạch và bảo vệ dữ liệu cá nhân của thực khách tại '}
          <strong className="text-slate-800">{settings.name || 'Bummi'}</strong>
        </p>
      </div>

      {/* 2 Tabs Switcher (Khi ở Trưng bày chỉ hiển thị tab Bảo mật) */}
      {featureFlags.canUseCart && (
      <div className="flex items-center justify-center gap-2 p-1 bg-slate-100/80 rounded-2xl border border-slate-200/80 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setActiveTab('purchase')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            currentTab === 'purchase'
              ? 'bg-white text-orange-800 shadow-xs border border-white'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Banknote className="w-3.5 h-3.5" />
          <span>Chính Sách Đặt Món &amp; Giao Hàng</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('privacy')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            currentTab === 'privacy'
              ? 'bg-white text-orange-800 shadow-xs border border-white'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Chính Sách Bảo Mật Thông Tin</span>
        </button>
      </div>
      )}

      {/* TAB 1: CHÍNH SÁCH ĐẶT MÓN & GIAO HÀNG */}
      {currentTab === 'purchase' && (
        <div className="space-y-3.5 animate-in fade-in duration-200">
          {/* Điều 1: Phương thức thanh toán linh hoạt COD / VietQR */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-orange-50/70 via-white to-amber-50/50 border border-orange-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-orange-900 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-orange-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                1
              </div>
              <h4>Hình Thức Đặt Món &amp; Thanh Toán Tiện Lợi</h4>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pl-8 leading-relaxed">
              <p>
                • <strong>COD (Thanh toán khi nhận món):</strong> Áp dụng cho mọi đơn hàng ăn vặt giao nội thành Hà Nội trong bán kính 10km. Khách nhận món nóng hổi, kiểm tra và gửi tiền mặt cho tài xế.
              </p>
              <p>
                • <strong>Chuyển khoản VietQR:</strong> Quý khách có thể thanh toán trước 100% qua mã VietQR tự động để nhận món không cần chuẩn bị tiền mặt, hoặc gửi tặng bạn bè, người thân.
              </p>
              <p>
                • <strong>Đơn hàng giá trị cao (Combo tiệc nhóm trên 1.000.000đ):</strong> Quán có thể liên hệ xác nhận đặt trước hoặc đề nghị cọc để chuẩn bị nguyên liệu chu đáo nhất.
              </p>
            </div>
          </div>

          {/* Điều 2: Chính sách đổi món hoặc hủy đơn */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-black shrink-0">
                2
              </div>
              <h4>Quy Định Đổi Món &amp; Hủy Đơn Hàng</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pl-8 pt-1">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
                <div className="font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Chưa Nấu Món</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Đơn vừa tạo trong 3-5 phút đầu (bếp chưa chế biến): Quý khách được đổi món hoặc <strong>hủy đơn miễn phí 100%</strong>.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 space-y-1 text-xs">
                <div className="font-bold text-amber-900 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Bếp Đang Nấu Món</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Món đã lên chảo/nồi: Quán hỗ trợ đổi cấp độ cay hoặc nước ngọt/topping nếu chưa đóng nắp hộp.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200/60 space-y-1 text-xs">
                <div className="font-bold text-rose-900 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>Shipper Đang Giao</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Món ăn đã đóng gói và shipper xuất phát: <strong>Không thể hủy đơn</strong> để tránh lãng phí đồ ăn đã nấu nóng.
                </p>
              </div>
            </div>
          </div>

          {/* Điều 3: Xử lý khi Giao Hàng Không Thành Công */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-amber-50/70 via-white to-orange-50/60 border border-amber-200/90 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-amber-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                3
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-700" />
                <h4>Quy Định Khi Giao Hàng Không Thành Công</h4>
              </div>
            </div>
            <div className="space-y-2 text-xs text-slate-700 pl-8 leading-relaxed">
              <p>
                Trường hợp Shipper giao đến nơi nhưng không liên lạc được với người nhận (gọi tối thiểu 3 cuộc cách nhau 3-5 phút) hoặc sai địa chỉ:
              </p>
              <div className="p-2.5 rounded-xl bg-white/90 border border-amber-200 space-y-1 text-[11.5px]">
                <p>
                  • <strong>Thời gian chờ giao:</strong> Shipper hỗ trợ chờ tại điểm giao tối đa <strong>10 - 15 phút</strong> để đảm bảo đồ ăn vẫn giữ được độ ấm nóng ngon nhất.
                </p>
                <p>
                  • <strong>Yêu cầu chuyển địa chỉ gần:</strong> Nếu khách đổi địa chỉ trong bán kính 1km, shipper hỗ trợ giao tiếp. Nếu xa hơn, vui lòng thanh toán thêm cước phụ thu theo khoảng cách.
                </p>
                <p>
                  • <strong>Từ chối nhận hàng không lý do (Boom hàng):</strong> Quán sẽ ghi nhận số điện thoại và tạm ngưng áp dụng hình thức COD cho các đơn hàng tiếp theo.
                </p>
              </div>
            </div>
          </div>

          {/* Điều 4: Cam kết chất lượng đồ ăn & Đổi trả */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-orange-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                4
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <h4>Cam Kết Chất Lượng Đồ Ăn &amp; An Toàn Vệ Sinh</h4>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pl-8 leading-relaxed">
              <p>
                • <strong>Đóng gói hộp giữ nhiệt:</strong> Đồ ăn được đóng hộp chuyên dụng, đậy kín, kèm thìa đũa sạch sẽ và nước chấm riêng biệt.
              </p>
              <p>
                • <strong>Đổi món / Hoàn tiền nhanh:</strong> Nếu món ăn bị đổ vỡ do quá trình vận chuyển, thiếu món, hoặc sai cấp độ cay so với đơn đặt, quán cam kết <strong>giao bù hỏa tốc miễn phí</strong> hoặc hoàn tiền món đó trong 15 phút.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CHÍNH SÁCH BẢO MẬT THÔNG TIN */}
      {currentTab === 'privacy' && (
        <div className="space-y-3.5 animate-in fade-in duration-200">
          {/* Mục 1: Mục đích thu thập */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50 border border-sky-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-sky-950 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                1
              </div>
              <h4>Mục Đích Thu Thập Dữ Liệu Khách Hàng</h4>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pl-8 leading-relaxed">
              {featureFlags.canUseCart ? (
                <>
                  <p>
                    • Chúng tôi chỉ thu thập các thông tin cần thiết phục vụ cho việc chế biến và giao đồ ăn: <strong>Họ tên, Số điện thoại người nhận, Địa chỉ giao hàng và Ghi chú món ăn (cấp độ cay, dị ứng, giờ nhận)</strong>.
                  </p>
                  <p>
                    • Số điện thoại được dùng để tài xế gọi điện nhận diện điểm giao và tích điểm thành viên.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    • Khi đăng ký tài khoản hội viên, Bummi chỉ lưu thông tin cơ bản do quý khách cung cấp (<strong>Họ tên, Số điện thoại, Email</strong>) để quản lý tài khoản và <strong>Bộ sưu tập món ăn yêu thích</strong>.
                  </p>
                  <p>
                    • Thông tin được sử dụng cho mục đích xác thực tài khoản và tư vấn thực đơn khi quý khách liên hệ.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Mục 2: Cam kết không chia sẻ dữ liệu */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-black shrink-0">
                2
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h4>Cam Kết Bảo Mật 100% - Không Tiết Lộ Cho Bên Thứ Ba</h4>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pl-8 leading-relaxed">
              <p>
                • Bummi cam kết <strong>không bán, không chuyển nhượng, không chia sẻ</strong> thông tin khách hàng cho bất kỳ tổ chức hay cá nhân bên thứ ba nào vì mục đích quảng cáo/thương mại.
              </p>
              <p>
                • Quý khách có toàn quyền yêu cầu xem, trích xuất hoặc xóa dữ liệu cá nhân trực tiếp trong mục <strong>Quyền Riêng Tư (NĐ 13/2023)</strong> của Tài khoản hội viên.
              </p>
            </div>
          </div>

          {/* Mục 3: An toàn giao dịch VietQR (Chỉ hiện khi bật Chế độ Bán hàng) */}
          {featureFlags.canUseCart && (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-xs sm:text-sm">
              <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                3
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-emerald-600" />
                <h4>Bảo Mật Giao Dịch Chuyển Khoản Ngân Hàng</h4>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pl-8 leading-relaxed">
              <p>
                • Giao dịch quét mã <strong>VietQR</strong> được thực hiện trực tiếp giữa ứng dụng Mobile Banking của quý khách và cổng thanh toán liên ngân hàng Napas.
              </p>
              <p>
                • Hệ thống của quán hoàn toàn <strong>không lưu trữ mật khẩu, mã OTP hay thông tin thẻ ngân hàng</strong> của quý khách, bảo đảm mức an toàn tuyệt đối.
              </p>
            </div>
          </div>
          )}
        </div>
      )}

      {/* Hotline Support & Action */}
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs">
          <PhoneCall className="w-4 h-4 text-orange-600 shrink-0" />
          <span className="text-slate-600">
            {featureFlags.canUseCart ? 'Hotline hỗ trợ & đặt món:' : 'Hotline hỗ trợ & tư vấn:'}{' '}
            <strong className="text-orange-700">{settings.hotline || '0906.721.442'}</strong> (09:00 - 23:00)
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-sm cursor-pointer transition-colors"
        >
          Đã Hiểu Chính Sách
        </button>
      </div>
    </div>
  );
};