import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  ShoppingBag,
  Eye,
  Lock,
  Unlock,
  KeyRound,
  ShoppingCart,
  Heart,
  Flame,
  Ticket,
  UserCheck,
  Bot,
  Scale,
  ExternalLink,
  Save,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

interface ComplianceModeSubpageProps {
  onBackToDashboard: () => void;
}

interface SwitchCardProps {
  checked: boolean;
  onChange: () => void;
  title: string;
  description: string;
  badge?: string;
  icon: React.ReactNode;
  accentColor?: 'emerald' | 'rose' | 'amber' | 'violet' | 'indigo' | 'sky';
}

const ToggleSwitchCard: React.FC<SwitchCardProps> = ({
  checked,
  onChange,
  title,
  description,
  badge,
  icon,
  accentColor = 'rose',
}) => {
  const activeBgMap: Record<string, string> = {
    emerald: 'bg-emerald-600',
    rose: 'bg-rose-600',
    amber: 'bg-amber-600',
    violet: 'bg-violet-600',
    indigo: 'bg-indigo-600',
    sky: 'bg-sky-600',
  };

  const iconBgMap: Record<string, string> = {
    emerald: checked ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400',
    rose: checked ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-400',
    amber: checked ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400',
    violet: checked ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-400',
    indigo: checked ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-400',
    sky: checked ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-400',
  };

  return (
    <div
      onClick={onChange}
      role="switch"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onChange();
        }
      }}
      className={`cursor-pointer rounded-2xl border p-4 transition-all flex items-start justify-between gap-4 select-none ${
        checked
          ? 'bg-white border-slate-200 shadow-sm hover:border-slate-300'
          : 'bg-slate-50/80 border-slate-200/80 opacity-85 hover:opacity-100'
      }`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${iconBgMap[accentColor]}`}>
          {icon}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
            {badge && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {badge}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
        </div>
      </div>

      <button
        type="button"
        aria-label={title}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors mt-1 ${
          checked ? activeBgMap[accentColor] : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
};

export const ComplianceModeSubpage: React.FC<ComplianceModeSubpageProps> = ({
  onBackToDashboard,
}) => {
  const { settings, updateSettings, featureFlags, verifyAdminPin, showToast } = useStore();

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [businessOwnerInfo, setBusinessOwnerInfo] = useState(settings.businessOwnerInfo || '');
  const [bctVerifiedBadgeUrl, setBctVerifiedBadgeUrl] = useState(settings.bctVerifiedBadgeUrl || '');
  const [pendingModeConfirm, setPendingModeConfirm] = useState<'CATALOGUE' | 'COMMERCE' | null>(null);

  const isCatalogue = featureFlags.isCatalogueMode;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) {
      setPinError('Vui lòng nhập mã PIN 2FA cấp độ 2.');
      return;
    }
    if (verifyAdminPin(pinInput.trim())) {
      setIsUnlocked(true);
      setPinError('');
      setPinInput('');
      showToast('Đã mở khóa khu vực Quản Lý Chế Độ Web.', 'success');
    } else {
      setPinError('Mã PIN 2FA không chính xác. Vui lòng thử lại.');
    }
  };

  const requestSwitchMode = (targetMode: 'CATALOGUE' | 'COMMERCE') => {
    if ((targetMode === 'CATALOGUE' && isCatalogue) || (targetMode === 'COMMERCE' && !isCatalogue)) {
      return;
    }
    setPendingModeConfirm(targetMode);
  };

  const confirmSwitchMode = () => {
    if (!pendingModeConfirm) return;
    const targetMode = pendingModeConfirm;
    setPendingModeConfirm(null);
    if (targetMode === 'CATALOGUE') {
      updateSettings({
        siteComplianceMode: 'CATALOGUE',
      });
      showToast('Đã kích hoạt CHẾ ĐỘ TRƯNG BÀY — Toàn bộ chức năng mua bán đã được ẩn & tạm khóa.', 'success');
    } else {
      updateSettings({
        siteComplianceMode: 'COMMERCE',
        enableCartAndOrdering: settings.enableCartAndOrdering ?? true,
        enableWishlistCollection: settings.enableWishlistCollection ?? true,
        enableFlashSaleCampaigns: settings.enableFlashSaleCampaigns ?? true,
        enableVoucherSystem: settings.enableVoucherSystem ?? true,
        enableCustomerAccounts: settings.enableCustomerAccounts ?? true,
      });
      showToast('Đã kích hoạt CHẾ ĐỘ BÁN HÀNG ĐẦY ĐỦ — Bạn có thể tùy chỉnh 6 công tắc bên dưới.', 'success');
    }
  };

  const handleSaveLegalInfo = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      businessOwnerInfo: businessOwnerInfo.trim(),
      bctVerifiedBadgeUrl: bctVerifiedBadgeUrl.trim(),
    });
    showToast('Đã lưu thông tin pháp lý & link chứng nhận Bộ Công Thương.', 'success');
  };

  if (!isUnlocked) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại Bảng điều khiển
          </button>
        </div>

        <div className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg p-8 text-center space-y-6 mt-6">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 text-amber-800 mb-3">
              <KeyRound className="w-3.5 h-3.5" /> Bảo Mật 2FA Cấp Độ 2
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-serif">
              Quản Lý Chế Độ Web
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Điều chỉnh trạng thái Trưng bày giới thiệu sản phẩm hoặc Bán hàng trực tuyến cùng các tính năng trên website. Vui lòng nhập mã PIN 2FA quản trị để mở khóa.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Mã PIN 2FA Quản Trị
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder="Nhập mã PIN cấp 2..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none text-center tracking-[0.4em] font-bold text-lg"
                autoFocus
              />
              {pinError && (
                <p className="text-xs font-medium text-rose-600 mt-1.5 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {pinError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Unlock className="w-4 h-4 text-amber-400" />
              Xác Nhận & Mở Khóa Bảng Điều Khiển
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Bảng điều khiển
        </button>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
              isCatalogue
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {isCatalogue ? (
              <>
                <ShieldCheck className="w-4 h-4" /> Đang chạy: Chế Độ Trưng Bày
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" /> Đang chạy: Chế Độ Bán Hàng Đầy Đủ
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => setIsUnlocked(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" /> Khóa lại
          </button>
        </div>
      </div>

      {/* Khối 1: 2 Nút Chuyển Đổi Lớn */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-slate-700" />
            1. Chọn Chế Độ Hoạt Động Toàn Trang
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Chuyển đổi tức thì giữa chế độ giới thiệu mẫu và bán hàng trực tuyến. Thiết lập được đồng bộ cho mọi thiết bị truy cập.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Nút Trưng Bày */}
          <button
            type="button"
            onClick={() => requestSwitchMode('CATALOGUE')}
            className={`text-left p-5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-4 ${
              isCatalogue
                ? 'border-emerald-500 bg-emerald-50/70 shadow-md ring-4 ring-emerald-500/10'
                : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/20'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Eye className="w-6 h-6" />
              </div>
              {isCatalogue ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đang kích hoạt
                </span>
              ) : (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                  Nhấn để chuyển
                </span>
              )}
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">
                Chế Độ Trưng Bày
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Tự động <strong>ẩn hoàn toàn & đóng băng logic nền</strong> của Giỏ hàng, Đặt đơn, Thanh toán/Cọc VietQR, Sale/Giờ vàng, Voucher, Doanh thu cả trên Web và Trang quản trị. Giữ lại <strong>Bộ sưu tập trong Tài khoản</strong> &amp; <strong>Tư vấn Zalo</strong>.
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5 italic">
                Ghi chú: Phù hợp khi website chỉ trưng bày mẫu mã giới thiệu, chưa phát sinh thủ tục thông báo BCT.
              </p>
            </div>
          </button>

          {/* Nút Bán Hàng Đầy Đủ */}
          <button
            type="button"
            onClick={() => requestSwitchMode('COMMERCE')}
            className={`text-left p-5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-4 ${
              !isCatalogue
                ? 'border-rose-500 bg-rose-50/60 shadow-md ring-4 ring-rose-500/10'
                : 'border-slate-200 bg-white hover:border-rose-300 hover:bg-rose-50/20'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShoppingBag className="w-6 h-6" />
              </div>
              {!isCatalogue ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-600 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đang kích hoạt
                </span>
              ) : (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                  Nhấn để mở khóa
                </span>
              )}
            </div>
            <div>
              <h4 className="font-bold text-base text-slate-900">
                Chế Độ Bán Hàng Đầy Đủ
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Mở lại toàn bộ chức năng Đơn hàng, Doanh thu, Giỏ hàng, Flash Sale &amp; Voucher trong Quản trị và Storefront, đồng thời mở bảng <strong>tinh chỉnh riêng từng công tắc bên dưới</strong>.
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5 italic">
                Ghi chú: Khuyến nghị bật khi đã sẵn sàng bán hàng trực tuyến và hoàn tất thông báo BCT theo quy định.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Khối 2: Công tắc Trợ lý AI Độc lập (Luôn bật/tắt được dù ở chế độ nào) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              2. Khối Trợ Lý AI Độc Lập (Không bị ảnh hưởng bởi chế độ Trưng bày)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Chỉ đóng vai trò tư vấn & giải đáp thông tin mẫu mã, hoạt động độc lập ở cả 2 chế độ.
            </p>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
            Công tắc #6
          </span>
        </div>

        <ToggleSwitchCard
          checked={featureFlags.canUseAiAssistant}
          onChange={() => {
            const next = !featureFlags.canUseAiAssistant;
            updateSettings({ enableAiAssistant: next });
            showToast(next ? 'Đã BẬT Trợ lý AI tư vấn hỏi đáp.' : 'Đã TẮT Trợ lý AI trên giao diện khách.', 'info');
          }}
          title="Trợ lý AI Tư vấn Hỏi đáp (Mascot AI)"
          badge="Độc lập"
          description="Khi ở chế độ Trưng bày, trợ lý AI tự động chuyển sang chế độ tư vấn mẫu & chỉ dẫn liên hệ Hotline/Zalo (ẩn thao tác thêm giỏ)."
          icon={<Bot className="w-5 h-5" />}
          accentColor="sky"
        />
      </div>

      {/* Khối 3: 5 Công Tắc Chi Tiết & Pháp Lý (Chỉ mở khi ở Chế độ Bán Hàng) */}
      {isCatalogue ? (
        <div className="bg-slate-50 rounded-3xl border border-dashed border-slate-300 p-6 text-center space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto" />
          <h4 className="font-bold text-slate-800 text-sm">
            5 Công tắc Thương Mại & Hồ Sơ Bán Hàng Đang Được Ẩn An Toàn
          </h4>
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
            Để đảm bảo website tuân thủ tuyệt đối trạng thái Giới thiệu / Trưng bày sản phẩm (chưa phát sinh giao dịch đặt hàng trực tuyến), hệ thống đã ẩn toàn bộ công tắc Giỏ hàng, Sale, Voucher, Đơn hàng và Cọc VietQR. Chuyển sang <strong>Chế Độ Bán Hàng Đầy Đủ</strong> phía trên khi bạn cần mở lại hoặc điều chỉnh riêng lẻ.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hộp A */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-600">Hộp A • Mua Sắm & Giữ Mẫu</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Giỏ Hàng & Bộ Sưu Tập Khách Hàng
                </h3>
              </div>

              <div className="space-y-3">
                <ToggleSwitchCard
                  checked={settings.enableCartAndOrdering !== false}
                  onChange={() => {
                    const next = settings.enableCartAndOrdering === false;
                    updateSettings({ enableCartAndOrdering: next });
                    showToast(next ? 'Đã BẬT Giỏ hàng & Đặt đơn trực tuyến.' : 'Đã TẮT Giỏ hàng & Đặt đơn trực tuyến.', 'info');
                  }}
                  title="Giỏ hàng & Đặt đơn trực tuyến"
                  badge="Công tắc #1"
                  description="Bật/tắt nút Thêm vào giỏ, Drawer giỏ hàng, Đặt đơn hàng, Tra cứu đơn và Lịch sử đơn trong Tài khoản."
                  icon={<ShoppingCart className="w-5 h-5" />}
                  accentColor="rose"
                />

                <ToggleSwitchCard
                  checked={settings.enableWishlistCollection !== false}
                  onChange={() => {
                    const next = settings.enableWishlistCollection === false;
                    updateSettings({ enableWishlistCollection: next });
                    showToast(next ? 'Đã BẬT Bộ sưu tập yêu thích.' : 'Đã TẮT Bộ sưu tập yêu thích.', 'info');
                  }}
                  title="Bộ sưu tập yêu thích (Chỉ xem trong Tài khoản)"
                  badge="Công tắc #2"
                  description="Cho phép khách lưu mẫu yêu thích vào danh sách riêng bên trong Tài khoản Hội viên (không hiển thị icon giỏ hàng bên ngoài)."
                  icon={<Heart className="w-5 h-5" />}
                  accentColor="indigo"
                />
              </div>
            </div>

            {/* Hộp B */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">Hộp B • Khuyến Mãi & Hội Viên</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Sale Giờ Vàng, Mã Voucher & Tài Khoản
                </h3>
              </div>

              <div className="space-y-3">
                <ToggleSwitchCard
                  checked={settings.enableFlashSaleCampaigns !== false}
                  onChange={() => {
                    const next = settings.enableFlashSaleCampaigns === false;
                    updateSettings({ enableFlashSaleCampaigns: next });
                    showToast(next ? 'Đã BẬT Chương trình Sale & Giờ vàng.' : 'Đã TẮT Chương trình Sale & Giờ vàng.', 'info');
                  }}
                  title="Chương trình Sale & Giờ vàng (Flash Sale)"
                  badge="Công tắc #3 • Riêng"
                  description="Tắt riêng đồng hồ đếm ngược Giờ vàng, badge giảm giá % và giá gạch ngang trên toàn bộ thẻ sản phẩm."
                  icon={<Flame className="w-5 h-5" />}
                  accentColor="amber"
                />

                <ToggleSwitchCard
                  checked={settings.enableVoucherSystem !== false}
                  onChange={() => {
                    const next = settings.enableVoucherSystem === false;
                    updateSettings({ enableVoucherSystem: next });
                    showToast(next ? 'Đã BẬT Hệ thống Mã Voucher.' : 'Đã TẮT Hệ thống Mã Voucher.', 'info');
                  }}
                  title="Hệ thống Mã Voucher & Đổi điểm"
                  badge="Công tắc #4 • Riêng"
                  description="Tắt riêng Kho Voucher, popup tặng mã, ví Voucher trong Tài khoản khách và dừng sweep hết hạn mã nền."
                  icon={<Ticket className="w-5 h-5" />}
                  accentColor="violet"
                />

                <ToggleSwitchCard
                  checked={settings.enableCustomerAccounts !== false}
                  onChange={() => {
                    const next = settings.enableCustomerAccounts === false;
                    updateSettings({ enableCustomerAccounts: next });
                    showToast(next ? 'Đã BẬT Hệ thống Tài khoản Khách hàng.' : 'Đã TẮT Hệ thống Tài khoản Khách hàng.', 'info');
                  }}
                  title="Hệ thống Tài khoản Khách hàng / Hội viên"
                  badge="Công tắc #5"
                  description="Bật/tắt nút Đăng nhập / Hội viên trên thanh tiêu đề và Cổng thông tin khách hàng."
                  icon={<UserCheck className="w-5 h-5" />}
                  accentColor="emerald"
                />
              </div>
            </div>
          </div>

          {/* Hộp C: Thông tin Doanh nghiệp & Badge Bộ Công Thương (nếu có) */}
          <form onSubmit={handleSaveLegalInfo} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">Hộp C • Thông Tin Chân Trang</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Thông Tin Hộ Kinh Doanh / Công Ty &amp; Link Xác Thực
                </h3>
              </div>
              {bctVerifiedBadgeUrl && (
                <a
                  href={bctVerifiedBadgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:underline"
                >
                  Kiểm tra liên kết <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tên Hộ Kinh Doanh / MST / Người đại diện (tùy chọn)
                </label>
                <input
                  type="text"
                  value={businessOwnerInfo}
                  onChange={(e) => setBusinessOwnerInfo(e.target.value)}
                  placeholder="VD: HKD V&V Florielle • MST: 8xxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Link hồ sơ Bộ Công Thương (online.gov.vn — tùy chọn)
                </label>
                <input
                  type="url"
                  value={bctVerifiedBadgeUrl}
                  onChange={(e) => setBctVerifiedBadgeUrl(e.target.value)}
                  placeholder="http://online.gov.vn/Home/WebDetails/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-slate-800 outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-colors"
              >
                <Save className="w-4 h-4" />
                Lưu Thông Tin Footer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal xác nhận chuyển chế độ web */}
      {pendingModeConfirm && (
        <div
          className="fixed inset-0 z-[100000] bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPendingModeConfirm(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                  pendingModeConfirm === 'CATALOGUE'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-base text-slate-900">
                  {pendingModeConfirm === 'CATALOGUE'
                    ? 'Xác nhận chuyển sang Chế Độ Trưng Bày?'
                    : 'Xác nhận bật Chế Độ Bán Hàng Đầy Đủ?'}
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {pendingModeConfirm === 'CATALOGUE'
                    ? 'Web sẽ ẩn toàn bộ Giỏ hàng, Đặt đơn, Thanh toán VietQR, Voucher, Sale, Đánh giá khách hàng và chi tiết địa chỉ giao hàng trên mọi thiết bị đang truy cập.'
                    : 'Web sẽ mở lại toàn bộ tính năng Giỏ hàng, Đặt đơn, Thanh toán VietQR, Voucher, Sale và Đánh giá khách hàng công khai trên website.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPendingModeConfirm(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={confirmSwitchMode}
                className={`px-4 py-2 rounded-xl text-white text-xs font-bold shadow-sm transition-colors cursor-pointer ${
                  pendingModeConfirm === 'CATALOGUE'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {pendingModeConfirm === 'CATALOGUE' ? 'Xác nhận Trưng bày' : 'Xác nhận Bán hàng'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
