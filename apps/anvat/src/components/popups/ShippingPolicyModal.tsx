import React from 'react';
import { Truck, ShieldCheck, CheckCircle2, PhoneCall, Flame } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface ShippingPolicyModalProps {
  onClose: () => void;
}

export const ShippingPolicyModal: React.FC<ShippingPolicyModalProps> = ({ onClose }) => {
  const { settings } = useStore();

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="text-center space-y-1">
        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-1.5 shadow-sm border border-orange-200 shrink-0">
          <Truck className="w-6 h-6" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-100 text-orange-900 text-[10.5px] font-bold">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span>Dịch Vụ Ship Nóng Hỏa Tốc Hà Nội</span>
          <span className="text-slate-400">•</span>
          <span>Giao nhanh 20P - 35P giữ nóng giòn</span>
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
          Chính Sách &amp; Bảng Giá Cước Giao Món Nóng Hỏa Tốc
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Xuất phát từ bếp <strong className="text-slate-700">{settings.address}</strong>
        </p>
      </div>

      {/* Bảng Giá Cước Theo Bán Kính (4 Tiers) */}
      <div className="space-y-2">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>Bảng Cước Phí Vận Chuyển Theo Bán Kính</span>
          <span className="text-[10px] text-orange-600 font-semibold lowercase">*tính theo Google Maps</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {/* Tier 1: Dưới 3km */}
          <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-50/90 to-amber-50/70 border border-orange-200/90 shadow-xs flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-slate-900">Bán Kính &lt; 3km</span>
                <span className="text-[9px] bg-orange-600 text-white font-bold px-1.5 py-0.2 rounded-full">
                  FREESHIP 150K
                </span>
              </div>
              <p className="text-[10.5px] text-slate-600">
                Mai Dịch, Dịch Vọng, Cầu Giấy, Nghĩa Tân, Mỹ Đình, ĐH Sư Phạm, ĐH Quốc Gia
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-extrabold text-sm text-orange-600">0₫ / 15.000₫</div>
              <div className="text-[9.5px] text-slate-400">(Miễn phí đơn từ 150k)</div>
            </div>
          </div>

          {/* Tier 2: 3 - 7km */}
          <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-slate-900">Bán Kính 3km - 7km</div>
              <p className="text-[10.5px] text-slate-500">
                Ba Đình, Tây Hồ, Thanh Xuân, Nam Từ Liêm, Bắc Từ Liêm
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-extrabold text-sm text-slate-800">20.000₫ - 30.000₫</div>
              <div className="text-[9.5px] text-orange-600 font-medium">Trợ giá 20k đơn từ 250k</div>
            </div>
          </div>

          {/* Tier 3: 7 - 12km */}
          <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-slate-900">Bán Kính 7km - 12km</div>
              <p className="text-[10.5px] text-slate-500">
                Đống Đa, Hoàn Kiếm, Hai Bà Trưng, Hà Đông
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-extrabold text-sm text-slate-800">35.000₫ - 45.000₫</div>
              <div className="text-[9.5px] text-slate-400">Đóng thùng giữ nhiệt</div>
            </div>
          </div>

          {/* Tier 4: > 12km & Ngoại thành */}
          <div className="p-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-slate-900">Trên 12km &amp; Ngoại Thành</div>
              <p className="text-[10.5px] text-slate-500">
                Long Biên, Hoàng Mai, Gia Lâm, Hoài Đức...
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-extrabold text-sm text-slate-800">50.000₫ - 65.000₫</div>
              <div className="text-[9.5px] text-slate-400">Hỗ trợ ship hỏa tốc</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Tiêu Chuẩn Giao Hàng Của Bếp VV */}
      <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-2.5 text-xs text-slate-700">
        <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5 pb-1 border-b border-slate-200">
          <ShieldCheck className="w-4 h-4 text-orange-600" />
          <span>Quy Trình &amp; Cam Kết Vận Chuyển Món Nóng Chuẩn Vị</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] leading-relaxed">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Nấu nóng khi có đơn:</strong> Bếp chỉ bắt đầu nấu khi đơn được duyệt để đảm bảo độ giòn của đồ chiên và độ dai của mỳ.
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Hộp giữ nhiệt tráng bạc:</strong> Đóng gói hộp giấy giữ nhiệt chuyên dụng, kèm túi nước dùng riêng chống tràn đổ.
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Tặng kèm sốt chấm &amp; kim chi:</strong> Mỗi phần ăn đều được tặng kèm đầy đủ thìa đũa dùng một lần và sốt đặc trưng của quán.
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Bảo hành đổi món 100%:</strong> Nếu món ăn bị nguội lạnh, đổ vỡ hoặc nhầm cấp độ cay, quán đổi mới hoặc hoàn tiền ngay.
            </div>
          </div>
        </div>
      </div>

      <div className="pt-1 flex flex-col sm:flex-row gap-2 justify-center">
        <a
          href={`tel:${settings.hotline}`}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Cần Giao Hỏa Tốc Ngay: {settings.hotline}</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
        >
          Đóng Cửa Sổ
        </button>
      </div>
    </div>
  );
};
