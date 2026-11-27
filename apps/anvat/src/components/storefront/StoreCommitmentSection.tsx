import React from 'react';

export const StoreCommitmentSection: React.FC = () => {
  return (
    <section className="container">
      <div className="glass-panel p-8 bg-gradient-to-r from-amber-50/70 via-white/80 to-orange-50/70 rounded-[32px] border border-white/80">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-lg font-bold text-slate-900">
            Quy Trình Phục Vụ Tại Quán Ăn Vặt VV
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Nóng hổi, siêu tốc và cam kết chuẩn vệ sinh an toàn thực phẩm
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
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">Nấu nóng khi có đơn</h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                Bếp chế biến nóng ngay khi nhận đơn, mỳ dai giòn, đồ chiên ráo dầu thơm nức.
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                3
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">Đóng hộp giữ nhiệt</h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                Đóng hộp giữ nhiệt, tách nước lẩu riêng, kèm sốt bơ tỏi và kim chi giòn ngọt.
              </p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/60 shadow-2xs space-y-1.5 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs">
                4
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-slate-800">Ship nóng tận cửa</h4>
              <p className="text-slate-500 text-[10.5px] sm:text-[11px] leading-relaxed">
                Giao nhanh 20 - 35 phút, trao tận tay món ngon bốc khói nghi ngút.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
