import React from 'react';
import { useStore } from '../../context/StoreContext';

export const StoreCommitmentSection: React.FC = () => {
  const { featureFlags } = useStore();
  const isCatalogue = !featureFlags.canUseCart;

  return (
    <section className="container">
      <div className="glass-panel p-8 bg-gradient-to-r from-amber-50/70 via-white/80 to-orange-50/70 rounded-[32px] border border-white/80">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-lg font-bold text-slate-900">
            {isCatalogue ? 'Cam Kết Chất Lượng Tại Bummi' : 'Quy Trình Phục Vụ Tại Bummi'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Nóng hổi, đậm đà chuẩn vị và cam kết chuẩn vệ sinh an toàn thực phẩm
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 text-xs">
          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                1
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">Chọn món &amp; Cấp độ</h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                Tùy chọn cấp độ mỳ cay, topping mỳ trộn hoặc set lẩu mini theo khẩu vị.
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                2
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                {isCatalogue ? 'Chế biến tươi ngon' : 'Nấu nóng khi có đơn'}
              </h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                {isCatalogue
                  ? 'Nguyên liệu tươi nhập mỗi ngày, mỳ dai giòn, đồ chiên ráo dầu thơm nức.'
                  : 'Bếp chế biến nóng ngay khi nhận đơn, mỳ dai giòn, đồ chiên ráo dầu thơm nức.'}
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                3
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                {isCatalogue ? 'Công thức chuẩn vị' : 'Đóng hộp giữ nhiệt'}
              </h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                {isCatalogue
                  ? 'Nước lẩu Tomyum & Kim chi hầm nhiều giờ, kèm sốt bơ tỏi và kim chi giòn ngọt.'
                  : 'Đóng hộp giữ nhiệt, tách nước lẩu riêng, kèm sốt bơ tỏi và kim chi giòn ngọt.'}
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                4
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">
                {isCatalogue ? 'Lưu Bộ sưu tập' : 'Ship nóng tận cửa'}
              </h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                {isCatalogue
                  ? 'Lưu món yêu thích vào Bộ sưu tập cá nhân hoặc nhắn Bummi để được tư vấn thực đơn.'
                  : 'Giao nhanh 20 - 35 phút, trao tận tay món ngon bốc khói nghi ngút.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
