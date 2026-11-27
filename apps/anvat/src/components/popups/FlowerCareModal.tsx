import React, { useState } from 'react';
import {
  BookOpen,
  Flame,
  Soup,
  UtensilsCrossed,
  Sparkles,
  ShieldCheck,
  Heart,
  Clock,
  Thermometer
} from 'lucide-react';

interface FlowerCareModalProps {
  onClose: () => void;
}

export const FlowerCareModal: React.FC<FlowerCareModalProps> = ({ onClose }) => {
  const [careTab, setCareTab] = useState<'noodles' | 'hotpot' | 'snacks'>('noodles');

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1">
        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 mx-auto flex items-center justify-center mb-1 shadow-sm border border-orange-200 shrink-0">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="font-extrabold text-lg sm:text-xl text-slate-900">
          Cẩm Nang Thưởng Thức Món Ngon Quán VV
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Bí quyết ăn ngon chuẩn vị từ Bếp Quán Ăn Vặt VV Cầu Giấy
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex p-1 bg-slate-100/90 rounded-2xl border border-white max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setCareTab('noodles')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'noodles' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🍜 Mỳ Cay &amp; Mỳ Trộn
        </button>
        <button
          type="button"
          onClick={() => setCareTab('hotpot')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'hotpot' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🍲 Lẩu Mini Mang Về
        </button>
        <button
          type="button"
          onClick={() => setCareTab('snacks')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            careTab === 'snacks' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🍗 Đồ Chiên &amp; Ăn Vặt
        </button>
      </div>

      {/* Tab 1: Mỳ Cay & Mỳ Trộn */}
      {careTab === 'noodles' && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">1. Chọn cấp độ cay phù hợp:</strong>
              <p className="text-slate-500 leading-relaxed">
                Nên bắt đầu ở Cấp 1 hoặc 2 để cảm nhận trọn vị ngọt thanh của nước hầm xương. Dùng kèm một ly trà đào để làm dịu độ cay nhanh chóng.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">2. Ăn nóng trong 15 - 20 phút:</strong>
              <p className="text-slate-500 leading-relaxed">
                Sợi mỳ Koreno giữ được độ dai dẻo chuẩn Hàn Quốc nhất khi nước còn bốc khói. Với mỳ trộn, hãy đảo đều sốt ngay khi mở nắp hộp.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <Thermometer className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">3. Cách hâm nóng tại nhà:</strong>
              <p className="text-slate-500 leading-relaxed">
                Đun sôi riêng nước dùng rồi thả mỳ vào tắt bếp ngay, hoặc quay mỳ trộn trong lò vi sóng 45 giây ở công suất vừa.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Lẩu Mini Mang Về */}
      {careTab === 'hotpot' && (
        <div className="space-y-2.5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
              <Soup className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">1. Đun sôi nước dùng tomyum / ninh xương:</strong>
              <p className="text-slate-500 leading-relaxed">
                Đổ túi nước dùng đóng kín của quán vào nồi đun sôi bùng. Nếu ăn nhạt có thể chế thêm 50 - 100ml nước lọc.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <div className="text-xs text-slate-700 space-y-0.5">
              <strong className="text-slate-900 block">2. Thứ tự nhúng topping chuẩn vị:</strong>
              <p className="text-slate-500 leading-relaxed">
                Cho nấm kim châm và các viên thả lẩu phô mai vào trước. Ba chỉ bò Mỹ chỉ cần nhúng tái 30 giây để giữ độ mềm ngọt.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Đồ Chiên & Ăn Vặt */}
      {careTab === 'snacks' && (
        <div className="space-y-2.5 text-xs text-slate-700">
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              🍗 Giữ Giòn Nem Chua Rán &amp; Gà Chiên:
            </strong>
            <p className="text-slate-500">
              Bật nồi chiên không dầu ở 160°C trong 3 - 4 phút, nem chua và gà sẽ giòn rụm và ráo dầu như vừa mới chiên.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
            <strong className="text-slate-900 font-bold flex items-center gap-1.5">
              🍋 Bảo Quản Chân Gà Sả Tắc:
            </strong>
            <p className="text-slate-500">
              Đậy kín hộp để trong ngăn mát tủ lạnh 3 - 5 ngày. Càng ngấm vị nước sốt quất sả ớt càng giòn ngon đậm đà.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
      >
        Đã Hiểu &amp; Đóng Cửa Sổ
      </button>
    </div>
  );
};
