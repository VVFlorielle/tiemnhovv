import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  LayoutTemplate,
  Save,
  Monitor,
  Smartphone,
  ArrowLeft,
  Eye,
  EyeOff,
  Home,
  Flower2,
  Sparkles,
  BookOpen,
  Info,
  Phone,
  Layers,
  ChevronRight,
  CheckCircle2,
  X,
  AlertTriangle,
  RotateCcw,
  Palette,
  ExternalLink,
  Tag,
  Gift,
  ShieldCheck,
  Check,
  Pencil
} from 'lucide-react';
import { useBodyScrollLock } from '../../../utils/scrollLock';
import { useStore } from '../../../context/StoreContext';
import { HeroBannerConfig, FlowerCategory, PromotionItem, BlogArticle } from '../../../types';

export interface CmsPreviewEditor {
  selected: string;
  select: (target: string) => void;
}

export function CmsPreviewTarget({
  editor,
  target,
  label,
  children,
  className = ''
}: {
  editor?: CmsPreviewEditor;
  target: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!editor) return <>{children}</>;
  const isSelected = editor.selected === target;
  return (
    <div
      data-cms-target={target}
      className={`group/target relative cursor-pointer transition-all duration-200 rounded-xl ${
        isSelected
          ? 'ring-2 ring-emerald-600 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
          : 'hover:ring-2 hover:ring-dashed hover:ring-emerald-400 hover:bg-emerald-50/20 active:ring-2 active:ring-emerald-500'
      } ${className}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        editor.select(target);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          editor.select(target);
        }
      }}
    >
      {children}
      <span
        className={`absolute top-2 right-2 max-w-[calc(100%-1rem)] px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold tracking-wide transition-all z-20 pointer-events-none shadow-sm flex items-center gap-1 truncate ${
          isSelected
            ? 'bg-emerald-700 text-white opacity-100 scale-100 ring-2 ring-white/80'
            : 'bg-slate-900/85 text-white backdrop-blur-xs opacity-0 group-hover/target:opacity-100 scale-95 group-hover/target:scale-100'
        }`}
      >
        <span className="shrink-0">✎</span> <span className="truncate">{label}</span>
      </span>
    </div>
  );
}

interface CmsLiveviewSubpageProps {
  onBackToDashboard: () => void;
  heroConfig: HeroBannerConfig;
  categories: FlowerCategory[];
  promotions: PromotionItem[];
  articles: BlogArticle[];
  updateHeroConfig: (cfg: Partial<HeroBannerConfig>) => void;
  updateCategories: (cats: FlowerCategory[]) => void;
  updatePromotions: (promos: PromotionItem[]) => void;
  updateArticles: (arts: BlogArticle[]) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  title?: string;
}

type CmsPageId =
  | 'home'
  | 'products'
  | 'services'
  | 'articles'
  | 'about'
  | 'contact'
  | 'footer'
  | 'branding';

interface CmsPageMeta {
  key: CmsPageId;
  label: string;
  icon: string;
  description: string;
  itemCount: number;
}

export const CmsLiveviewSubpage: React.FC<CmsLiveviewSubpageProps> = ({
  onBackToDashboard,
  heroConfig,
  categories,
  promotions,
  articles,
  updateHeroConfig,
  updateCategories,
  updatePromotions,
  updateArticles,
  showToast,
  title = 'Trình Quản Lý Giao Diện & Live Webview'
}) => {
  const { settings, updateSettings, products } = useStore();
  // Navigation & Workspace State
  const [selectedPage, setSelectedPage] = useState<CmsPageId>('home');
  const [desktopWorkspaceOpen, setDesktopWorkspaceOpen] = useState(false);
  const [workspaceItem, setWorkspaceItem] = useState<string>('hero');
  const [mobileHomeInspectorOpen, setMobileHomeInspectorOpen] = useState(false);

  // Discard Confirmation Modal State (No window.confirm)
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  // Lock body scroll when workspace or modals are active
  useBodyScrollLock(desktopWorkspaceOpen || showDiscardConfirm || mobileHomeInspectorOpen);

  // Draft States
  const [draftHero, setDraftHero] = useState<HeroBannerConfig>(heroConfig);
  const [draftCategories, setDraftCategories] = useState<FlowerCategory[]>(categories);
  const [draftPromotions, setDraftPromotions] = useState<PromotionItem[]>(promotions);
  const [draftArticles, setDraftArticles] = useState<BlogArticle[]>(articles);

  // Additional sections draft (About, Services, Contact, Footer, Branding)
  const [draftServices, setDraftServices] = useState({
    title: 'Dịch Vụ Ăn Vặt & Đồ Uống Giao Nóng',
    subtitle: 'Mỳ cay 7 cấp độ, mỳ trộn sốt cay, lẩu mini mang về, trà hoa quả và đồ ăn vặt đóng hộp giữ nhiệt',
    weddingTitle: 'Combo Tiệc Nhóm & Liên Hoan Văn Phòng',
    weddingSubtitle: 'Phục vụ tiệc ăn vặt sinh nhật, liên hoan lớp học, văn phòng công ty với ưu đãi hấp dẫn',
    weddingCta: 'Đặt Combo Nhóm Giao Ngay'
  });

  const [draftAbout, setDraftAbout] = useState({
    badge: 'CÂU CHUYỆN THƯƠNG HIỆU',
    title: 'Quán Ăn Vặt VV - Hương Vị Đậm Đà Khó Quên',
    subtitle: 'Từng món ăn được chế biến nóng hổi, nguyên liệu tươi sạch, trọn vẹn hương vị ăn vặt giới trẻ',
    floristBadge: 'ĐỘI NGŨ ĐẦU BẾP',
    floristTitle: 'Bếp Trưởng Tâm Huyết',
    floristSubtitle: 'Chế biến theo công thức độc quyền, sốt cay tê kích thích vị giác'
  });

  const [draftContact, setDraftContact] = useState({
    badge: 'KẾT NỐI VỚI QUÁN ĂN VẶT VV',
    title: 'Cửa Hàng Ăn Vặt & Bếp Giao Nóng Hỏa Tốc',
    hotline: '0906.721.442',
    address: '105 Doãn Kế Thiện, Mai Dịch, Cầu Giấy, Hà Nội',
    openingHours: '09:00 - 23:00 (Mở cửa tất cả các ngày)',
    mapCta: 'Xem Chỉ Đường Google Maps'
  });

  const [draftFooter, setDraftFooter] = useState({
    brandName: 'Quán Ăn Vặt VV - Món Ngon Nóng Hổi',
    slogan: 'Mỳ cay, mỳ trộn, lẩu mini, trà trái cây - Giao hỏa tốc 15 - 35 phút',
    hotlineText: 'Hotline CSKH: 0906.721.442',
    copyright: '© 2026 Quán Ăn Vặt VV. Bản quyền thuộc về Quán Ăn Vặt VV.'
  });

  const [draftBranding, setDraftBranding] = useState({
    brandName: 'Quán Ăn Vặt VV',
    brandSlogan: 'Ăn vặt thả ga - Đậm đà chuẩn vị',
    primaryColor: '#ea580c',
    accentColor: '#f59e0b',
    mascotName: 'Bé Bếp VV 🍜'
  });

  // Section Visibility Map
  const [sectionsVisibility, setSectionsVisibility] = useState<Record<string, boolean>>({
    hero: true,
    categories: true,
    bestseller: true,
    promotions: true,
    trustBadges: true,
    servicesIntro: true,
    servicesWedding: true,
    articles: true,
    aboutStory: true,
    aboutFlorist: true,
    contactHotline: true,
    contactMap: true,
    footerLinks: true,
    brandingInfo: true
  });

  // Check if draft has unsaved changes
  const hasUnsavedChanges =
    JSON.stringify(draftHero) !== JSON.stringify(heroConfig) ||
    JSON.stringify(draftCategories) !== JSON.stringify(categories) ||
    JSON.stringify(draftPromotions) !== JSON.stringify(promotions) ||
    JSON.stringify(draftArticles) !== JSON.stringify(articles);

  const toggleSection = (id: string) => {
    setSectionsVisibility((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Welcome Pages Meta Cards
  const cmsWelcomePages: CmsPageMeta[] = [
    {
      key: 'home',
      label: 'Trang Chủ (Home Page)',
      icon: '🍜',
      description: 'Hero banner, danh mục món hot, món bestseller, voucher ưu đãi và cam kết giao nóng 15-35p',
      itemCount: 5
    },
    {
      key: 'products',
      label: 'Thực Đơn & Bảng Giá (Catalog)',
      icon: '🍲',
      description: 'Lưới món ăn vặt, bộ lọc danh mục mỳ cay, lẩu mini, phân loại giá bán và Best Seller',
      itemCount: 3
    },
    {
      key: 'services',
      label: 'Dịch Vụ & Combo Tiệc (Services)',
      icon: '🍢',
      description: 'Combo ăn vặt nhóm, phục vụ liên hoan, tiệc sinh nhật, văn phòng giao nóng tận nơi',
      itemCount: 2
    },
    {
      key: 'articles',
      label: 'Cẩm Nang Ẩm Thực (Blog)',
      icon: '📖',
      description: 'Bí quyết nấu mỳ cay 7 cấp độ, mẹo chọn món ngon chuẩn vị, review ẩm thực',
      itemCount: 3
    },
    {
      key: 'about',
      label: 'Giới Thiệu Quán Ăn (About)',
      icon: '🏮',
      description: 'Câu chuyện thương hiệu Quán Ăn Vặt VV, tâm huyết đầu bếp và tiêu chuẩn nguyên liệu sạch',
      itemCount: 2
    },
    {
      key: 'contact',
      label: 'Liên Hệ & Bản Đồ (Contact)',
      icon: '📍',
      description: 'Hotline đặt món, kênh Zalo CSKH, địa chỉ quán 105 Doãn Kế Thiện và widget Google Maps',
      itemCount: 2
    },
    {
      key: 'footer',
      label: 'Chân Trang Website (Footer)',
      icon: '⚓',
      description: 'Thông tin bản quyền thương hiệu, hotline đặt món, chính sách đổi trả bù món 15p',
      itemCount: 2
    },
    {
      key: 'branding',
      label: 'Nhận Diện Thương Hiệu (Branding)',
      icon: '🎨',
      description: 'Tên thương hiệu, slogan quán ăn, màu sắc nhận diện và linh vật Bé Bếp VV 🍜',
      itemCount: 2
    }
  ];

  // Component Tree Configuration per Page
  const pageTreeItems: Record<CmsPageId, { id: string; label: string; icon: string }[]> = {
    home: [
      { id: 'hero', label: 'Hero Banner Chính', icon: '🍜' },
      { id: 'categories', label: 'Danh Mục Món Ăn Hot', icon: '🍲' },
      { id: 'bestseller', label: 'Bộ Sưu Tập Món Bestseller', icon: '👑' },
      { id: 'promotions', label: 'Voucher & Mã Ưu Đãi Đang Chạy', icon: '🎁' },
      { id: 'trustBadges', label: 'Cam Kết Giao Nóng 15-35P & Freeship', icon: '⚡' }
    ],
    products: [
      { id: 'productsHeader', label: 'Tiêu Đề Thực Đơn & Bảng Giá', icon: '🍲' },
      { id: 'categoriesFilter', label: 'Thanh Phân Loại Danh Mục Món', icon: '🍜' },
      { id: 'productsGrid', label: 'Lưới Danh Sách Món Ăn Vặt', icon: '📦' }
    ],
    services: [
      { id: 'servicesIntro', label: 'Giới Thiệu Dịch Vụ Món Ăn', icon: '🎨' },
      { id: 'servicesWedding', label: 'Combo Tiệc Nhóm & Văn Phòng', icon: '🍢' }
    ],
    articles: [
      { id: 'articlesHeader', label: 'Tiêu Đề Cẩm Nang Ẩm Thực', icon: '📰' },
      { id: 'articlesList', label: 'Danh Sách Bài Viết Ẩm Thực', icon: '📖' }
    ],
    about: [
      { id: 'aboutStory', label: 'Câu Chuyện Quán Ăn Vặt VV', icon: '🏮' },
      { id: 'aboutFlorist', label: 'Đội Ngũ Bếp Trưởng Tâm Huyết', icon: '🍳' }
    ],
    contact: [
      { id: 'contactHotline', label: 'Hotline & Kênh Zalo Đặt Món', icon: '📞' },
      { id: 'contactMap', label: 'Bản Đồ Quán 105 Doãn Kế Thiện', icon: '📍' }
    ],
    footer: [
      { id: 'footerLinks', label: 'Liên Kết Chân Trang & Bản Quyền', icon: '⚓' },
      { id: 'footerPolicy', label: 'Chính Sách Đổi Trả & Bồi Hoàn Món', icon: '🛡️' }
    ],
    branding: [
      { id: 'brandIdentity', label: 'Tên Thương Hiệu & Slogan Quán', icon: '🏷️' },
      { id: 'brandMascot', label: 'Linh Vật Bé Bếp VV 🍜', icon: '🍳' }
    ]
  };

  const currentTree = pageTreeItems[selectedPage] || pageTreeItems.home;

  const workspaceMetaMap: Record<CmsPageId, { title: string; shortTitle: string }> = {
    home: { title: 'CHỈNH SỬA TRANG CHỦ', shortTitle: 'Trang chủ' },
    products: { title: 'CHỈNH SỬA BẢNG GIÁ & THỰC ĐƠN', shortTitle: 'Thực đơn' },
    services: { title: 'CHỈNH SỬA DỊCH VỤ & COMBO NHÓM', shortTitle: 'Dịch vụ' },
    articles: { title: 'CHỈNH SỬA CẨM NANG & TIN TỨC', shortTitle: 'Cẩm nang' },
    about: { title: 'CHỈNH SỬA GIỚI THIỆU THƯƠNG HIỆU', shortTitle: 'Giới thiệu' },
    contact: { title: 'CHỈNH SỬA LIÊN HỆ & CỬA HÀNG', shortTitle: 'Liên hệ' },
    footer: { title: 'CHỈNH SỬA CHÂN TRANG FOOTER', shortTitle: 'Chân trang' },
    branding: { title: 'QUẢN LÝ NHẬN DIỆN & LINH VẬT', shortTitle: 'Thương hiệu' }
  };

  const currentWorkspaceMeta = workspaceMetaMap[selectedPage] || workspaceMetaMap.home;

  const openWorkspace = (pageId: CmsPageId) => {
    setSelectedPage(pageId);
    const initialItem = pageTreeItems[pageId]?.[0]?.id || 'hero';
    setWorkspaceItem(initialItem);
    setMobileHomeInspectorOpen(false);
    setDesktopWorkspaceOpen(true);
    window.history.pushState({ cmsWorkspace: pageId }, '', window.location.hash);
  };

  const changeWorkspaceItem = (itemId: string) => {
    setWorkspaceItem(itemId);
    if (typeof window !== 'undefined' && window.innerWidth <= 1100) {
      setMobileHomeInspectorOpen(true);
      window.history.pushState({ cmsInspector: itemId }, '', window.location.hash);
    }
  };

  const handleCloseWorkspace = () => {
    if (hasUnsavedChanges) {
      setShowDiscardConfirm(true);
      return;
    }
    setMobileHomeInspectorOpen(false);
    setDesktopWorkspaceOpen(false);
  };

  const handleDiscardChanges = () => {
    setDraftHero(heroConfig);
    setDraftCategories(categories);
    setDraftPromotions(promotions);
    setDraftArticles(articles);
    setShowDiscardConfirm(false);
    setMobileHomeInspectorOpen(false);
    showToast('Đã khôi phục dữ liệu ban đầu!', 'info');
  };

  const handleSaveAndApply = () => {
    updateHeroConfig(draftHero);
    updateCategories(draftCategories);
    updatePromotions(draftPromotions);
    updateArticles(draftArticles);
    setMobileHomeInspectorOpen(false);
    setDesktopWorkspaceOpen(false);
    showToast('Đã lưu và áp dụng toàn bộ cấu hình giao diện website thành công! ✨', 'success');
  };

  // Popstate listener for mobile phone back button / browser back gesture
  React.useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (mobileHomeInspectorOpen) {
        setMobileHomeInspectorOpen(false);
        e.stopImmediatePropagation();
        return;
      }
      if (desktopWorkspaceOpen) {
        if (hasUnsavedChanges) {
          setShowDiscardConfirm(true);
        } else {
          setDesktopWorkspaceOpen(false);
        }
        e.stopImmediatePropagation();
        return;
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [mobileHomeInspectorOpen, desktopWorkspaceOpen, hasUnsavedChanges]);

  // Editor instance for CmsPreviewTarget
  const previewEditor: CmsPreviewEditor = {
    selected: workspaceItem,
    select: (target: string) => {
      setWorkspaceItem(target);
      if (typeof window !== 'undefined' && window.innerWidth <= 1100) {
        setMobileHomeInspectorOpen(true);
        window.history.pushState({ cmsInspector: target }, '', window.location.hash);
      }
    }
  };

  // ==========================================
  // RENDER MIDDLE PREVIEW CANVAS
  // ==========================================
  const renderCanvasPreview = () => {
    switch (selectedPage) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* 1. Hero Banner Target */}
            {sectionsVisibility.hero && (
              <CmsPreviewTarget
                editor={previewEditor}
                target="hero"
                label="Hero Banner Chính (Bấm để sửa)"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white p-6 sm:p-10 shadow-md">
                  <div className="relative z-10 max-w-xl space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-500/20 text-orange-300 border border-orange-400/30">
                      {draftHero.badge || 'Quán Ăn Vặt VV - Hà Nội'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                      {draftHero.title || 'Món Ngon Đậm Vị - Ăn Vặt Cực Mê'}
                    </h2>
                    <p className="text-sm text-emerald-100/90 leading-relaxed">
                      {draftHero.subtitle ||
                        'Mỗi món ăn là sự tâm huyết của đầu bếp, chế biến nóng hổi từ nguồn nguyên liệu tươi ngon chuẩn vị mỗi ngày.'}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                      >
                        {draftHero.ctaText || 'Khám Phá Món Ngon Ngay'}
                      </button>
                    </div>
                  </div>
                  {draftHero.backgroundImage && (
                    <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-30 pointer-events-none">
                      <img
                        src={draftHero.backgroundImage}
                        alt="Hero"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </CmsPreviewTarget>
            )}

            {/* 2. Categories Target */}
            {sectionsVisibility.categories && (
              <CmsPreviewTarget
                editor={previewEditor}
                target="categories"
                label="Danh Mục Món Ăn (Bấm để sửa)"
              >
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-100 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        DANH MỤC MÓN NGON THEO SỞ THÍCH
                      </span>
                      <h3 className="text-base font-bold text-slate-800">
                        Chọn Món Phù Hợp Với Khẩu Vị Của Bạn
                      </h3>
                    </div>
                    <span className="text-xs text-slate-400">6 danh mục</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {draftCategories.slice(0, 6).map((cat) => (
                      <div
                        key={cat.id}
                        className="p-2.5 rounded-xl border border-slate-100 bg-slate-50/60 flex items-center gap-2.5"
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                          <img
                            src={cat.imageUrl}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-xs text-slate-800 truncate">{cat.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">{cat.description || cat.tagline}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CmsPreviewTarget>
            )}

            {/* 3. Bestseller Target */}
            {sectionsVisibility.bestseller && (
              <CmsPreviewTarget
                editor={previewEditor}
                target="bestseller"
                label="Bộ Sưu Tập Bestseller (Bấm để sửa)"
              >
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-100 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                        MÓN ĂN ĐƯỢC YÊU THÍCH NHẤT
                      </span>
                      <h3 className="text-base font-bold text-slate-800">Món Ăn Bestseller Của Quán</h3>
                    </div>
                    <span className="text-xs text-emerald-600 font-medium">Xem tất cả ›</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {(products && products.length > 0 ? products.slice(0, 4) : []).map((prod) => (
                      <div
                        key={prod.id}
                        className="p-2 rounded-xl border border-slate-100 bg-slate-50/40 space-y-1.5"
                      >
                        <div className="aspect-square rounded-lg bg-orange-100/40 overflow-hidden">
                          {prod.imageUrl ? (
                            <img src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-orange-600 font-bold text-xs">
                              {prod.name}
                            </div>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-700 truncate">
                          {prod.name}
                        </p>
                        <p className="text-xs font-extrabold text-emerald-700">
                          {new Intl.NumberFormat('vi-VN').format(prod.price)}₫
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CmsPreviewTarget>
            )}

            {/* 4. Promotions Target */}
            {sectionsVisibility.promotions && (
              <CmsPreviewTarget
                editor={previewEditor}
                target="promotions"
                label="Voucher & Mã Ưu Đãi (Bấm để sửa)"
              >
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-amber-500/10 border border-amber-200/80 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                        ƯU ĐÃI ĐỘC QUYỀN
                      </span>
                      <h3 className="text-base font-bold text-slate-800">Mã Giảm Giá Đang Chạy</h3>
                    </div>
                    <span className="text-xs text-amber-700 font-bold">
                      {draftPromotions.length} Voucher
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {draftPromotions.slice(0, 2).map((promo) => (
                      <div
                        key={promo.id}
                        className="p-3 rounded-xl bg-white border border-amber-200 flex items-center justify-between shadow-xs"
                      >
                        <div>
                          <span className="px-2 py-0.5 rounded font-mono font-bold text-xs bg-amber-100 text-amber-800">
                            {promo.code}
                          </span>
                          <p className="text-xs text-slate-600 mt-1">{promo.description}</p>
                        </div>
                        <span className="text-xs font-bold text-emerald-700">
                          -{new Intl.NumberFormat('vi-VN').format(promo.discountAmount)}₫
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CmsPreviewTarget>
            )}

            {/* 5. Trust Badges */}
            {sectionsVisibility.trustBadges && (
              <CmsPreviewTarget
                editor={previewEditor}
                target="trustBadges"
                label="Cam Kết Món Nóng Hổi & Giao Siêu Tốc (Bấm để sửa)"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                  <div className="text-center p-2">
                    <p className="text-base">⚡</p>
                    <p className="font-bold text-xs text-emerald-950 mt-1">Giao Nhanh 15-60P</p>
                    <p className="text-[10px] text-emerald-700">Nội thành Hà Nội</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-base">🍜</p>
                    <p className="font-bold text-xs text-emerald-950 mt-1">Nóng Hổi Mỗi Ngày</p>
                    <p className="text-[10px] text-emerald-700">Chế biến ngay khi nhận đơn</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-base">📸</p>
                    <p className="font-bold text-xs text-emerald-950 mt-1">Chụp Duyệt Ảnh Thật</p>
                    <p className="text-[10px] text-emerald-700">Trước khi giao</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-base">🎁</p>
                    <p className="font-bold text-xs text-emerald-950 mt-1">Tặng Kèm Thiệp & Nơ</p>
                    <p className="text-[10px] text-emerald-700">In chữ nghệ thuật</p>
                  </div>
                </div>
              </CmsPreviewTarget>
            )}
          </div>
        );

      case 'products':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="productsHeader"
              label="Tiêu Đề & Bảng Giá Thực Đơn (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-emerald-900 text-white space-y-2">
                <span className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                  THỰC ĐƠN MÓN NGON NÓNG HỔI
                </span>
                <h2 className="text-2xl font-bold">Khám Phá Các Món Ăn Mới Nhất</h2>
                <p className="text-xs text-emerald-100">
                  Phân loại theo từng khẩu vị, độ cay tê và mức giá học sinh sinh viên minh bạch.
                </p>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="categoriesFilter"
              label="Thanh Phân Loại Món Ăn (Bấm để sửa)"
            >
              <div className="flex gap-2 overflow-x-auto p-2 bg-white rounded-xl border border-slate-200">
                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold text-xs shrink-0"
                >
                  Tất Cả Món Ăn
                </button>
                {draftCategories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-medium text-xs shrink-0"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'services':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="servicesIntro"
              label="Giới Thiệu Dịch Vụ Ẩm Thực (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-xs">
                <span className="text-xs font-bold text-emerald-700 uppercase">
                  DỊCH VỤ CHUYÊN NGHIỆP
                </span>
                <h3 className="text-xl font-bold text-slate-800">{draftServices.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{draftServices.subtitle}</p>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="servicesWedding"
              label="Combo Tiệc Sinh Nhật & Liên Hoan (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-3">
                <span className="text-xs font-bold text-orange-700 uppercase">COMBO TIỆC ĂN VẶT 2026</span>
                <h3 className="text-lg font-bold text-slate-800">{draftServices.weddingTitle}</h3>
                <p className="text-xs text-slate-600">{draftServices.weddingSubtitle}</p>
                <button
                  type="button"
                  className="px-4 py-2 rounded-xl bg-orange-600 text-white font-bold text-xs"
                >
                  {draftServices.weddingCta}
                </button>
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'articles':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="articlesHeader"
              label="Tiêu Đề Cẩm Nang Ăn Ngon (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-orange-700 uppercase">
                  CẨM NANG &amp; CÂU CHUYỆN ẨM THỰC
                </span>
                <h3 className="text-xl font-bold text-slate-800">
                  Bí Quyết Thưởng Thức Món Ăn Chuẩn Vị &amp; Review Món Hot
                </h3>
                <p className="text-xs text-slate-600">
                  Chia sẻ từ đầu bếp và đội ngũ Quán Ăn Vặt VV Hà Nội.
                </p>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="articlesList"
              label="Danh Sách Bài Viết (Bấm để sửa)"
            >
              <div className="space-y-3">
                {draftArticles.slice(0, 3).map((art) => (
                  <div
                    key={art.id}
                    className="p-3.5 rounded-xl bg-white border border-slate-100 flex gap-3 shadow-xs"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 truncate">{art.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                        {art.summary}
                      </p>
                      <span className="text-[10px] text-emerald-700 font-bold mt-1 inline-block">
                        Đọc tiếp ›
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="aboutStory"
              label="Câu Chuyện Thương Hiệu (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-emerald-700 uppercase">
                  {draftAbout.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-800">{draftAbout.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{draftAbout.subtitle}</p>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="aboutFlorist"
              label="Đội Ngũ Bếp Trưởng (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                <span className="text-xs font-bold text-emerald-800 uppercase">
                  {draftAbout.floristBadge}
                </span>
                <h3 className="text-lg font-bold text-slate-800">{draftAbout.floristTitle}</h3>
                <p className="text-xs text-slate-600">{draftAbout.floristSubtitle}</p>
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="contactHotline"
              label="Hotline Đặt Món & Quán Ăn (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-sky-700 uppercase">
                  {draftContact.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-800">{draftContact.title}</h3>
                <div className="space-y-1 text-xs text-slate-700">
                  <p>
                    <strong>Hotline Đặt Món:</strong> {draftContact.hotline}
                  </p>
                  <p>
                    <strong>Địa chỉ:</strong> {draftContact.address}
                  </p>
                  <p>
                    <strong>Giờ mở cửa:</strong> {draftContact.openingHours}
                  </p>
                </div>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="contactMap"
              label="Bản Đồ Showroom & Chỉ Đường (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-2">
                <h4 className="font-bold text-sm">Vị Trí Cửa Hàng Trên Bản Đồ</h4>
                <p className="text-xs text-slate-300">
                  105 Doãn Kế Thiện, Mai Dịch, Cầu Giấy, Hà Nội
                </p>
                <button
                  type="button"
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs"
                >
                  {draftContact.mapCta}
                </button>
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'footer':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="footerLinks"
              label="Chân Trang & Thông Tin Bản Quyền (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
                <h3 className="text-lg font-bold text-emerald-400">{draftFooter.brandName}</h3>
                <p className="text-xs text-slate-300">{draftFooter.slogan}</p>
                <p className="text-xs text-slate-400">{draftFooter.hotlineText}</p>
                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                  {draftFooter.copyright}
                </div>
              </div>
            </CmsPreviewTarget>
          </div>
        );

      case 'branding':
        return (
          <div className="space-y-6">
            <CmsPreviewTarget
              editor={previewEditor}
              target="brandIdentity"
              label="Tên Thương Hiệu & Slogan (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-emerald-700 uppercase">
                  NHẬN DIỆN THƯƠNG HIỆU
                </span>
                <h2 className="text-2xl font-black text-slate-900">{draftBranding.brandName}</h2>
                <p className="text-xs text-slate-600">{draftBranding.brandSlogan}</p>
              </div>
            </CmsPreviewTarget>
            <CmsPreviewTarget
              editor={previewEditor}
              target="brandMascot"
              label="Linh Vật Trợ Lý Ảo Flori (Bấm để sửa)"
            >
              <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-200 flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-3xl shadow-xs">
                  🍜
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{draftBranding.mascotName}</h4>
                  <p className="text-xs text-slate-600">
                    Linh vật hoạt họa hỗ trợ khách hàng, chọn món và nhận diện thương hiệu.
                  </p>
                </div>
              </div>
            </CmsPreviewTarget>
          </div>
        );

      default:
        return null;
    }
  };

  // ==========================================
  // RENDER RIGHT INSPECTOR FORM
  // ==========================================
  const renderInspector = () => {
    switch (workspaceItem) {
      case 'hero':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Huy hiệu nhỏ (Badge)</label>
              <input
                type="text"
                value={draftHero.badge || ''}
                onChange={(e) => setDraftHero({ ...draftHero, badge: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                placeholder="Quán Ăn Vặt VV..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề chính (Title)</label>
              <input
                type="text"
                value={draftHero.title || ''}
                onChange={(e) => setDraftHero({ ...draftHero, title: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                placeholder="Món Ăn Vặt Nóng Hổi..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mô tả phụ (Subtitle)</label>
              <textarea
                rows={3}
                value={draftHero.subtitle || ''}
                onChange={(e) => setDraftHero({ ...draftHero, subtitle: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                placeholder="Mỗi món ăn là một trải nghiệm chuẩn vị..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nút bấm chính (CTA Text)</label>
              <input
                type="text"
                value={draftHero.ctaText || ''}
                onChange={(e) => setDraftHero({ ...draftHero, ctaText: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                placeholder="Khám Phá Thực Đơn Ngay"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">URL Ảnh nền Hero</label>
              <input
                type="text"
                value={draftHero.backgroundImage || ''}
                onChange={(e) => setDraftHero({ ...draftHero, backgroundImage: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600 font-mono"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Họa Tiết / Linh Vật Góc Tiêu Đề Đầu Trang</label>
              <div className="space-y-1.5">
                <select
                  value={settings.floralCornerTopImage || '/tiem-an-vat/images/floral/floral-corner-rose-peony.webp'}
                  onChange={(e) => updateSettings({ floralCornerTopImage: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600 bg-white font-medium"
                >
                  <option value="/tiem-an-vat/images/floral/floral-corner-rose-peony.webp">🌹 Họa Tiết Hoa Cổ Điển</option>
                  <option value="/tiem-an-vat/images/floral/floral-corner-peach-lisianthus.webp">🌸 Họa Tiết Cát Tường &amp; Đào Mơ</option>
                  <option value="">🚫 Không hiển thị họa tiết (Phong cách tối giản)</option>
                </select>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold cursor-pointer transition-colors text-[11px]">
                    <span>Tải ảnh linh vật / họa tiết riêng (.png, .webp)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (ev) => {
                            if (ev.target?.result) {
                              updateSettings({ floralCornerTopImage: ev.target.result as string });
                              showToast?.('Đã cập nhật họa tiết góc đầu trang mới!', 'success');
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                  {settings.floralCornerTopImage && (
                    <button
                      type="button"
                      onClick={() => updateSettings({ floralCornerTopImage: '' })}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Gỡ bỏ
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case 'categories':
      case 'categoriesFilter':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-600">
              Chỉnh sửa thông tin danh mục món ăn hiển thị trên trang chủ và bộ lọc:
            </p>
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {draftCategories.slice(0, 6).map((cat, idx) => (
                <div key={cat.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <span className="text-[10px] font-bold uppercase text-emerald-700">
                    Danh mục #{idx + 1}: {cat.name}
                  </span>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">Tên Danh Mục</label>
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => {
                        const updated = [...draftCategories];
                        updated[idx] = { ...updated[idx], name: e.target.value };
                        setDraftCategories(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">Mô tả ngắn</label>
                    <input
                      type="text"
                      value={cat.description || ''}
                      onChange={(e) => {
                        const updated = [...draftCategories];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setDraftCategories(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">URL Ảnh đại diện</label>
                    <input
                      type="text"
                      value={cat.imageUrl || ''}
                      onChange={(e) => {
                        const updated = [...draftCategories];
                        updated[idx] = { ...updated[idx], imageUrl: e.target.value };
                        setDraftCategories(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-mono text-[10px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'bestseller':
      case 'productsHeader':
      case 'productsGrid':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-600">
              Khu vực hiển thị các món ăn bán chạy nhất quán. Món ăn được quản lý tự động từ phân hệ Quản lý Thực đơn.
            </p>
            <div className="p-3.5 rounded-xl bg-orange-50/80 border border-orange-200 text-xs text-orange-900 space-y-1.5">
              <p className="font-bold">💡 Mẹo trưng bày Bestseller:</p>
              <p className="text-[11px] leading-relaxed">
                Để gán một món ăn vào danh sách Bestseller xuất hiện ở vị trí ưu tiên trên trang chủ, bạn hãy vào <strong>Quản lý Thực đơn</strong> và gắn nhãn <strong>Best Seller</strong> hoặc <strong>Hot</strong> của món đó.
              </p>
            </div>
          </div>
        );

      case 'promotions':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-600">
              Chỉnh sửa thông điệp ưu đãi của các mã voucher nổi bật hiển thị trên trang chủ:
            </p>
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {draftPromotions.slice(0, 3).map((promo, idx) => (
                <div key={promo.id} className="p-3 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
                  <span className="text-[10px] font-bold uppercase text-amber-800">
                    Voucher #{idx + 1}: {promo.code}
                  </span>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">Mã Code</label>
                    <input
                      type="text"
                      value={promo.code}
                      onChange={(e) => {
                        const updated = [...draftPromotions];
                        updated[idx] = { ...updated[idx], code: e.target.value.toUpperCase() };
                        setDraftPromotions(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">Mô tả hiển thị</label>
                    <input
                      type="text"
                      value={promo.description}
                      onChange={(e) => {
                        const updated = [...draftPromotions];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setDraftPromotions(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600">Số tiền giảm (VNĐ)</label>
                    <input
                      type="number"
                      value={promo.discountAmount}
                      onChange={(e) => {
                        const updated = [...draftPromotions];
                        updated[idx] = { ...updated[idx], discountAmount: Number(e.target.value) };
                        setDraftPromotions(updated);
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'trustBadges':
        return (
          <div className="space-y-4">
            <p className="text-xs text-slate-600">
              Khu vực 4 cam kết chất lượng món ăn (Giao nóng 15-35p, nguyên liệu tươi sạch, đóng gói hộp giữ nhiệt, đổi trả bù món 15p).
            </p>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <p className="font-bold">✅ Tiêu chuẩn cam kết Quán Ăn Vặt VV</p>
              <p className="text-[11px] text-emerald-800">
                Hiển thị nổi bật giúp tăng 45% tỷ lệ chốt đơn và sự tin cậy của khách hàng đặt món online.
              </p>
            </div>
          </div>
        );

      case 'servicesIntro':
      case 'servicesWedding':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề dịch vụ chính</label>
              <input
                type="text"
                value={draftServices.title}
                onChange={(e) => setDraftServices({ ...draftServices, title: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mô tả dịch vụ</label>
              <textarea
                rows={3}
                value={draftServices.subtitle}
                onChange={(e) => setDraftServices({ ...draftServices, subtitle: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <span className="text-[11px] font-bold uppercase text-orange-700">Khối Combo Tiệc</span>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề gói combo</label>
                <input
                  type="text"
                  value={draftServices.weddingTitle}
                  onChange={(e) => setDraftServices({ ...draftServices, weddingTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nút bấm đặt lịch</label>
                <input
                  type="text"
                  value={draftServices.weddingCta}
                  onChange={(e) => setDraftServices({ ...draftServices, weddingCta: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                />
              </div>
            </div>
          </div>
        );

      case 'aboutStory':
      case 'aboutFlorist':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Huy hiệu giới thiệu</label>
              <input
                type="text"
                value={draftAbout.badge}
                onChange={(e) => setDraftAbout({ ...draftAbout, badge: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề câu chuyện</label>
              <input
                type="text"
                value={draftAbout.title}
                onChange={(e) => setDraftAbout({ ...draftAbout, title: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nội dung câu chuyện</label>
              <textarea
                rows={3}
                value={draftAbout.subtitle}
                onChange={(e) => setDraftAbout({ ...draftAbout, subtitle: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <span className="text-[11px] font-bold uppercase text-emerald-800">Khối Đội Ngũ Bếp Trưởng</span>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề bếp trưởng</label>
                <input
                  type="text"
                  value={draftAbout.floristTitle}
                  onChange={(e) => setDraftAbout({ ...draftAbout, floristTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
                />
              </div>
            </div>
          </div>
        );

      case 'contactHotline':
      case 'contactMap':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề liên hệ</label>
              <input
                type="text"
                value={draftContact.title}
                onChange={(e) => setDraftContact({ ...draftContact, title: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hotline Đặt Món</label>
              <input
                type="text"
                value={draftContact.hotline}
                onChange={(e) => setDraftContact({ ...draftContact, hotline: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Địa chỉ showroom</label>
              <input
                type="text"
                value={draftContact.address}
                onChange={(e) => setDraftContact({ ...draftContact, address: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giờ mở cửa</label>
              <input
                type="text"
                value={draftContact.openingHours}
                onChange={(e) => setDraftContact({ ...draftContact, openingHours: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
          </div>
        );

      case 'footerLinks':
      case 'footerPolicy':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tên thương hiệu chân trang</label>
              <input
                type="text"
                value={draftFooter.brandName}
                onChange={(e) => setDraftFooter({ ...draftFooter, brandName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Slogan chân trang</label>
              <input
                type="text"
                value={draftFooter.slogan}
                onChange={(e) => setDraftFooter({ ...draftFooter, slogan: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Dòng bản quyền (Copyright)</label>
              <input
                type="text"
                value={draftFooter.copyright}
                onChange={(e) => setDraftFooter({ ...draftFooter, copyright: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
          </div>
        );

      case 'brandIdentity':
      case 'brandMascot':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tên thương hiệu</label>
              <input
                type="text"
                value={draftBranding.brandName}
                onChange={(e) => setDraftBranding({ ...draftBranding, brandName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Slogan chính</label>
              <input
                type="text"
                value={draftBranding.brandSlogan}
                onChange={(e) => setDraftBranding({ ...draftBranding, brandSlogan: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tên linh vật quán ăn</label>
              <input
                type="text"
                value={draftBranding.mascotName}
                onChange={(e) => setDraftBranding({ ...draftBranding, mascotName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-emerald-600"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8 text-slate-400 text-xs">
            Chọn một thành phần trên cây thư mục bên trái hoặc nhấp trực tiếp vào bản xem trước ở giữa để chỉnh sửa.
          </div>
        );
    }
  };

  return (
    <div className="portal cms-portal-container pb-6">
      {/* 1. CMS Welcome Section (Chưa mở Workspace) */}
      {!desktopWorkspaceOpen && (
        <section className="cms-editor-welcome relative" aria-label="Chọn khu vực muốn chỉnh sửa">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="mb-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-700 text-xs font-bold border border-slate-200 transition-all cursor-pointer shadow-2xs"
            title="Trở về Bàn làm việc"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Trở về Bàn làm việc</span>
          </button>
          <div className="cms-editor-welcome-watermark" aria-hidden="true">
            🌸
          </div>
          <span className="cms-editor-welcome-kicker">QUẢN LÝ NỘI DUNG PUBLIC</span>
          <h2>Chọn khu vực muốn chỉnh sửa</h2>
          <p>Chọn một khu vực để mở bản xem trước và chỉnh sửa từng thành phần trong giao diện Public.</p>
          {hasUnsavedChanges && (
            <span className="cms-editor-welcome-draft">● Có thay đổi chưa lưu</span>
          )}
          <div className="cms-editor-welcome-grid">
            {cmsWelcomePages.map(({ key, label, icon, description }) => (
              <button
                key={key}
                type="button"
                className="cms-editor-welcome-card"
                onClick={() => openWorkspace(key)}
              >
                <span className="cms-editor-welcome-card-icon">{icon}</span>
                <span className="cms-editor-welcome-card-copy">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <span className="cms-editor-welcome-card-arrow" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 2. Full-Screen CMS Editor Workspace Overlay (Chuẩn PhotoTiinLove) */}
      {desktopWorkspaceOpen && (
        <div
          className="cms-desktop-editor-backdrop"
          aria-label="Đóng cửa sổ chỉnh sửa"
          onClick={handleCloseWorkspace}
        />
      )}
      {desktopWorkspaceOpen && (
        <section
          className="cms-desktop-editor-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={currentWorkspaceMeta.title}
        >
          <header className="cms-desktop-editor-header">
            <div>
              <small>CHỈNH SỬA WEBSITE</small>
              <h2>{currentWorkspaceMeta.title}</h2>
            </div>
            <div className="cms-desktop-editor-header-actions">
              <span className="cms-preview-draft-badge">Bản nháp</span>
              <button
                type="button"
                className="secondary"
                aria-label="Đóng chỉnh sửa"
                onClick={handleCloseWorkspace}
              >
                Đóng
              </button>
            </div>
          </header>

          <div className="cms-desktop-editor-grid">
            {/* Column 1: Tree (Desktop left column | Mobile top horizontal scrollbar) */}
            <aside
              className="cms-desktop-editor-tree"
              aria-label={`Thành phần ${currentWorkspaceMeta.title}`}
            >
              <div className="cms-builder-pane-title">
                <span>☰</span>
                <strong>{currentWorkspaceMeta.shortTitle}</strong>
              </div>
              <div className="cms-builder-group">
                <span>THÀNH PHẦN</span>
                {currentTree.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={workspaceItem === item.id ? 'active' : ''}
                    onClick={() => changeWorkspaceItem(item.id)}
                  >
                    <span>•</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </aside>

            {/* Column 2: Live Canvas (Desktop center | Mobile live scrollable canvas) */}
            <section
              className="cms-desktop-editor-preview"
              aria-label="Bản xem trước website"
            >
              <div className="cms-builder-preview-bar">
                <span>👆 Chọn thành phần để chỉnh sửa</span>
                <div className="cms-builder-preview-actions">
                  <span>Xem trước mở rộng</span>
                </div>
              </div>
              <div className="cms-desktop-editor-canvas">
                <div className="cms-desktop-editor-frame">
                  {renderCanvasPreview()}
                </div>
              </div>
            </section>

            {/* Mobile Inspector Backdrop (Div only, dark glass blur) */}
            {mobileHomeInspectorOpen && (
              <div
                className="cms-desktop-mobile-inspector-backdrop"
                aria-label="Đóng bảng chỉnh sửa"
                onClick={() => setMobileHomeInspectorOpen(false)}
              />
            )}

            {/* Column 3: Inspector (Desktop right panel | Mobile floating bottom sheet / popup) */}
            <aside
              className={`cms-desktop-editor-inspector ${mobileHomeInspectorOpen ? 'mobile-open' : ''}`}
              aria-label="Bảng chỉnh sửa"
            >
              <button
                type="button"
                className="cms-desktop-mobile-inspector-close"
                aria-label="Đóng bảng chỉnh sửa"
                onClick={() => setMobileHomeInspectorOpen(false)}
              >
                ×
              </button>
              <div className="cms-inspector-heading">
                <div>
                  <small>{currentWorkspaceMeta.shortTitle.toUpperCase()}</small>
                  <h3>{currentTree.find((item) => item.id === workspaceItem)?.label || 'Thuộc tính'}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSection(workspaceItem)}
                  className="px-2.5 py-1 text-xs font-bold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                  title="Ẩn/hiện khối này trên web"
                >
                  {sectionsVisibility[workspaceItem] !== false ? '👁 Hiển thị' : '◉̸ Đang ẩn'}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {renderInspector()}
              </div>

              <div className="cms-inspector-actions">
                <button
                  type="button"
                  className="secondary"
                  onClick={handleDiscardChanges}
                >
                  Hủy thay đổi
                </button>
                <button
                  type="button"
                  className="primary"
                  onClick={handleSaveAndApply}
                >
                  Lưu thay đổi
                </button>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* 3. In-App Discard Confirmation Modal (Dùng createPortal vào document.body) */}
      {showDiscardConfirm && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[100050] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-extrabold text-base text-slate-900">Hủy Các Thay Đổi?</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Bạn đang có các thay đổi chưa được lưu vào hệ thống. Bạn có chắc chắn muốn hủy bỏ và đóng trình chỉnh sửa không?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowDiscardConfirm(false)}
                className="py-2.5 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                Tiếp tục sửa
              </button>
              <button
                type="button"
                onClick={handleDiscardChanges}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-600/20 transition-colors cursor-pointer"
              >
                Hủy thay đổi
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
