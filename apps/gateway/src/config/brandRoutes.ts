export interface StoreGatewayConfig {
  id: 'florielle' | 'anvat';
  brandName: string;
  subtitle: string;
  badge: string;
  ctaLabel: string;
  displayUrl: string;
  targetUrl: string;
  accent: 'emerald' | 'orange';
  hours: string;
  deliverySpeed: string;
  highlights: string[];
  previewProducts: {
    name: string;
    price: string;
    tag: string;
    imageUrl: string;
  }[];
}

function resolveStoreTargetUrls(): { floralUrl: string; snackUrl: string } {
  const envFloral = (import.meta as any).env?.VITE_FLORAL_URL as string | undefined;
  const envSnack = (import.meta as any).env?.VITE_SNACK_URL as string | undefined;

  if (typeof window === 'undefined') {
    return {
      floralUrl: envFloral || '/tiem-hoa/',
      snackUrl: envSnack || '/bummi/',
    };
  }

  return {
    floralUrl: envFloral || `${window.location.origin}/tiem-hoa/`,
    snackUrl: envSnack || `${window.location.origin}/bummi/`,
  };
}

export function getStoreGatewayConfigs(): StoreGatewayConfig[] {
  const { floralUrl, snackUrl } = resolveStoreTargetUrls();
  const displayHost =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
      ? window.location.host
      : 'tiemnhovv.pages.dev';

  return [
    {
      id: 'florielle',
      brandName: 'V&V Florielle',
      subtitle: 'Hoa Tươi • Hoa Sáp • Hoa Lụa',
      badge: 'HOA NGHỆ THUẬT',
      ctaLabel: 'Xem V&V Florielle',
      displayUrl: `${displayHost}/tiem-hoa`,
      targetUrl: floralUrl,
      accent: 'emerald',
      hours: '07:00 – 22:30',
      deliverySpeed: 'Hoa Thiết Kế',
      highlights: ['Khai Trương', 'Hoa Sinh Nhật', 'Lan Hồ Điệp'],
      previewProducts: [
        {
          name: 'Bó Hồng Đỏ Ecuador',
          price: '1.250.000₫',
          tag: 'Bán Chạy',
          imageUrl: '/products/fl-01.webp',
        },
        {
          name: 'Lẵng Hoa Phát Tài',
          price: '890.000₫',
          tag: 'Mới Về',
          imageUrl: '/products/fl-11.webp',
        },
        {
          name: 'Bó Mẫu Đơn Peony',
          price: '1.650.000₫',
          tag: 'Cao Cấp',
          imageUrl: '/products/fl-25.webp',
        },
      ],
    },
    {
      id: 'anvat',
      brandName: 'Bummi',
      subtitle: 'Lẩu, Mỳ Cay, Ăn Vặt Bummi',
      badge: 'LẨU • MỲ CAY • ĂN VẶT',
      ctaLabel: 'Vào Bummi',
      displayUrl: `${displayHost}/bummi`,
      targetUrl: snackUrl,
      accent: 'orange',
      hours: '09:00 – 23:00',
      deliverySpeed: 'Ẩm Thực Trẻ',
      highlights: ['Mỳ Cay 7 Cấp', 'Lẩu Mini', 'Trà Hoa Quả'],
      previewProducts: [
        {
          name: 'Mỳ Cay Hải Sản',
          price: '55.000₫',
          tag: 'Best Seller',
          imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80',
        },
        {
          name: 'Mỳ Trộn Phô Mai',
          price: '49.000₫',
          tag: 'Món Hot',
          imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80',
        },
        {
          name: 'Lẩu Mini Bò Mỹ',
          price: '139.000₫',
          tag: 'Nổi Bật',
          imageUrl: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?w=600&auto=format&fit=crop&q=80',
        },
      ],
    },
  ];
}
