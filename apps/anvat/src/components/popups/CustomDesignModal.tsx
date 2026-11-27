import React, { useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Info,
  UtensilsCrossed,
  ImagePlus,
  Trash2,
  Send,
  Flame
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';
import { compressImage } from '../../utils/imageCompressor';

interface CustomDesignModalProps {
  onClose: () => void;
}

export const CustomDesignModal: React.FC<CustomDesignModalProps> = ({ onClose }) => {
  const { settings, showToast, createCustomDesignRequest } = useStore();

  const [cdName, setCdName] = useState('');
  const [cdPhone, setCdPhone] = useState('');
  const [cdOccasion, setCdOccasion] = useState('Ăn vặt nhóm bạn');
  const [cdBudget, setCdBudget] = useState('150.000₫ - 300.000₫');
  const [cdNotes, setCdNotes] = useState('');
  const [cdAddress, setCdAddress] = useState('');
  const [cdDate, setCdDate] = useState('');
  const [cdSampleImage, setCdSampleImage] = useState<string | null>(null);
  const [cdSubmittedOrder, setCdSubmittedOrder] = useState<Order | null>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast('Kích thước ảnh tối đa 10MB!', 'error');
      return;
    }
    try {
      const compressed = await compressImage(file, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.85,
        maxSizeBytes: 200 * 1024
      });
      setCdSampleImage(compressed);
      showToast('Đã tải và tối ưu ảnh món ăn thành công!', 'success');
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        setCdSampleImage(reader.result as string);
        showToast('Đã tải ảnh món ăn lên thành công!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomDesignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cdName.trim() || !cdPhone.trim()) {
      showToast('Vui lòng nhập Họ tên và Số điện thoại để quán liên hệ!', 'error');
      return;
    }

    try {
      const order = createCustomDesignRequest({
        senderName: cdName,
        senderPhone: cdPhone,
        occasion: cdOccasion,
        budget: cdBudget,
        sampleImage: cdSampleImage || undefined,
        notes: cdNotes,
        deliveryDate: cdDate || undefined,
        deliveryAddress: cdAddress || undefined
      });

      setCdSubmittedOrder(order);
      showToast('Đã gửi yêu cầu combo món ăn tới quán!', 'success');
    } catch {
      showToast('Có lỗi xảy ra khi gửi yêu cầu, vui lòng thử lại!', 'error');
    }
  };

  if (cdSubmittedOrder) {
    return (
      <div className="text-center py-6 px-3 sm:px-6 space-y-4 animate-in zoom-in-95">
        <div className="w-16 h-16 rounded-3xl bg-orange-100 text-orange-600 mx-auto flex items-center justify-center shadow-md border border-orange-200 shrink-0">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Đã Gửi Thành Công
          </span>
          <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900">
            Quán Ăn Vặt VV Đã Nhận Yêu Cầu!
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Mã đơn chờ xác nhận:{' '}
            <strong className="text-slate-900 font-mono font-bold text-sm">
              #{cdSubmittedOrder.id}
            </strong>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-left space-y-2 text-xs text-slate-700">
          <div className="flex items-start gap-2.5">
            <Flame className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Quy trình chuẩn bị món:</strong> Bếp của quán sẽ kiểm tra nguyên liệu tươi trong ngày và chuẩn bị combo theo đúng mức giá và dặn dò của bạn.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <PhoneCall className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            <div>
              Quán sẽ gọi điện hoặc nhắn tin Zalo tới số{' '}
              <strong className="font-bold text-orange-900">{cdPhone}</strong> trong vòng{' '}
              <strong>5 phút</strong> để chốt thực đơn và tiến hành nấu nóng.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              Đóng hộp giữ nhiệt tráng bạc, kèm đầy đủ đồ chấm sốt bơ tỏi và kim chi giòn tan.
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <a
            href={`tel:${settings.hotline}`}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Gọi Bếp Xác Nhận Gấp: {settings.hotline}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setCdSubmittedOrder(null);
              setCdNotes('');
              setCdSampleImage(null);
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
          >
            Hoàn Tất &amp; Đóng
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleCustomDesignSubmit} className="space-y-4">
      <div className="text-center space-y-1 mb-2">
        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 mx-auto flex items-center justify-center mb-1.5 shadow-sm border border-orange-200 shrink-0">
          <UtensilsCrossed className="w-6 h-6" />
        </div>
        <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
          Đặt Combo Món Ăn Theo Yêu Cầu Riêng
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Gửi thông tin món và dặn dò khẩu vị riêng cho bếp. Quán Ăn Vặt VV sẽ chốt đơn và nấu nóng ngay!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Họ và tên của bạn <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={cdName}
            onChange={(e) => setCdName(e.target.value)}
            placeholder="VD: Tuấn Anh"
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Số điện thoại / Zalo <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={cdPhone}
            onChange={(e) => setCdPhone(e.target.value)}
            placeholder="VD: 0987654321"
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">Dịp đặt món</label>
          <select
            value={cdOccasion}
            onChange={(e) => setCdOccasion(e.target.value)}
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold focus:outline-none cursor-pointer"
          >
            <option value="Ăn vặt nhóm bạn">Ăn Vặt &amp; Tụ Tập Nhóm Bạn</option>
            <option value="Sinh nhật">Tiệc Sinh Nhật Nhỏ</option>
            <option value="Bữa trưa / Ăn xế">Bữa Trưa / Ăn Xế Văn Phòng</option>
            <option value="Đêm muộn xem phim">Cày Phim / Chơi Game Đêm Muộn</option>
            <option value="Khác">Nhu Cầu Khác</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">Mức ngân sách dự kiến</label>
          <select
            value={cdBudget}
            onChange={(e) => setCdBudget(e.target.value)}
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold focus:outline-none cursor-pointer"
          >
            <option value="100.000₫ - 200.000₫">100.000₫ - 200.000₫</option>
            <option value="200.000₫ - 400.000₫">200.000₫ - 400.000₫</option>
            <option value="400.000₫ - 800.000₫">400.000₫ - 800.000₫</option>
            <option value="Trên 800.000₫">Nhóm đông (Trên 800.000₫)</option>
            <option value="Theo thỏa thuận">Theo thỏa thuận sau khi tư vấn</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-slate-700 mb-1">
          Đính kèm ảnh món hoặc set tham khảo (Tùy chọn)
        </label>
        {cdSampleImage ? (
          <div className="relative inline-block border-2 border-orange-400 rounded-2xl overflow-hidden shadow-sm">
            <img
              src={cdSampleImage}
              alt="Ảnh món đính kèm"
              className="w-32 h-32 object-cover"
            />
            <button
              type="button"
              onClick={() => setCdSampleImage(null)}
              className="absolute top-1.5 right-1.5 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-md cursor-pointer"
              title="Xóa ảnh này"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <label className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-2xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-slate-50/60 hover:bg-orange-50/40 transition-colors">
            <ImagePlus className="w-6 h-6 text-orange-600" />
            <span className="text-xs font-semibold text-slate-700">
              Bấm để chọn ảnh món từ điện thoại hoặc máy tính
            </span>
            <span className="text-[10px] text-slate-400">
              Hỗ trợ định dạng JPG, PNG, WEBP (Tối đa 10MB)
            </span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        )}
      </div>

      <div>
        <label className="block text-[11px] font-bold text-slate-700 mb-1">
          Yêu cầu chi tiết &amp; Dặn dò Bếp
        </label>
        <textarea
          rows={3}
          value={cdNotes}
          onChange={(e) => setCdNotes(e.target.value)}
          placeholder="VD: Cần 2 mỳ cay cấp 2, 1 set lẩu mini nhiều thịt bò, thêm 2 cốc trà đào ít đá, giao lúc 19h..."
          className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 text-slate-800"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Ngày giờ cần món (Dự kiến)
          </label>
          <input
            type="text"
            value={cdDate}
            onChange={(e) => setCdDate(e.target.value)}
            placeholder="VD: 18h30 tối nay"
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-800"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Địa chỉ nhận món (Nếu giao tận nơi)
          </label>
          <input
            type="text"
            value={cdAddress}
            onChange={(e) => setCdAddress(e.target.value)}
            placeholder="VD: KTX Trường ĐH Ngoại Ngữ, Cầu Giấy..."
            className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-800"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-xs shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
        >
          <Send className="w-4 h-4" />
          <span>Gửi Yêu Cầu Cho Quán Xác Nhận Ngay</span>
        </button>
      </div>
    </form>
  );
};
