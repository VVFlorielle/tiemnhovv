import React, { useState } from 'react';
import { FlowerProduct } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingBag, Eye, Sparkles, Zap, Heart, MessageCircle } from 'lucide-react';
import { PeachBlossomTag } from './PeachBlossomTag';

interface ProductCardProps {
  product: FlowerProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct, featureFlags, isProductInCollection, toggleProductInCollection, settings } = useStore();
  const isSaved = isProductInCollection(product.id);
  const zaloHref = `https://zalo.me/${(settings.hotline || '').replace(/[^0-9]/g, '')}`;
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleAddToCartOnly = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.isAvailable) return;

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // Safe ignore
      }
    }

    // openDrawer = false: chỉ thêm giỏ, thông báo toast góc phải tự tắt sau 2s, không mở drawer
    addToCart(product, 1, 'Cay Vừa (Cấp 2)', 'Giao nóng giòn!', false);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.isAvailable) return;

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // Safe ignore
      }
    }

    // openDrawer = true: thêm giỏ và mở thẳng drawer điền thông tin đặt hàng
    addToCart(product, 1, 'Cay Vừa (Cấp 2)', 'Giao nóng giòn!', true);
  };

  const fallbackSnackImage = 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80';
  const displayImage = product.imageUrl && product.imageUrl.trim() !== '' ? product.imageUrl : fallbackSnackImage;

  return (
    <div
      onClick={() => setSelectedProduct(product)}
      className="glass-card rounded-[20px] sm:rounded-[24px] border border-white/80 bg-white/75 backdrop-blur-xl flex flex-col justify-between overflow-hidden cursor-pointer group hover:shadow-xl transition-all"
    >
      {/* Top Media Container - REAL PHOTOGRAPHY IMAGE */}
      <div className="relative p-2 sm:p-2.5">
        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner group">
          <img
            src={imageError ? fallbackSnackImage : displayImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108 opacity-100"
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              if (!imageError) {
                setImageError(true);
                (e.currentTarget as HTMLImageElement).src = fallbackSnackImage;
              }
            }}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/70 via-slate-100 to-orange-50/50 animate-pulse" />
          )}
        </div>

        {/* Khung hoa đào màu cam đặc biệt (Peach Blossom Flower Frame) bên trái */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex flex-col gap-1 items-start z-10 pointer-events-none max-w-[85%]">
          {product.tag && (
            <PeachBlossomTag tag={product.tag} size="sm" />
          )}
          {!product.isAvailable && (
            <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-700/90 text-white shadow-sm backdrop-blur-xs">
              Tạm hết món
            </span>
          )}
        </div>

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 rounded-xl m-2.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="p-2.5 rounded-full bg-white/90 text-slate-800 hover:bg-white hover:text-emerald-700 shadow-md transition-all hover:scale-110"
            title="Xem chi tiết"
          >
            <Eye className="w-4 h-4" />
          </button>
          {product.isAvailable && featureFlags.canUseCart ? (
            <button
              onClick={handleAddToCartOnly}
              className="p-2.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-all hover:scale-110"
              title="Thêm nhanh vào giỏ"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          ) : featureFlags.canUseCollection ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleProductInCollection(product.id);
              }}
              className={`p-2.5 rounded-full shadow-md transition-all hover:scale-110 ${
                isSaved ? 'bg-rose-600 text-white' : 'bg-white/95 text-rose-600 hover:bg-rose-50'
              }`}
              title={isSaved ? 'Đã lưu trong Bộ sưu tập' : 'Lưu vào Bộ sưu tập'}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          ) : null}
        </div>
      </div>

      {/* Card Info Body - Tối ưu tỷ lệ chuẩn Phototiinlove */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 sm:gap-1.5 text-amber-500 mb-1">
            <div className="flex items-center">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
              <span className="ml-0.5 sm:ml-1 font-semibold text-slate-700 text-[11px] sm:text-xs">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-slate-400 text-[10px] sm:text-[11px]">({product.reviewCount} đánh giá)</span>
          </div>

          {/* Product Name */}
          <h3 className="font-bold text-xs sm:text-sm text-slate-800 line-clamp-2 leading-snug group-hover:text-orange-700 transition-colors min-h-[32px] sm:min-h-[38px]">
            {product.name}
          </h3>

          {/* Flower Composition Pills - Compact Single-Line Tag + Counter Badge (Chống dồn ứ làm méo thẻ) */}
          <div className="flex items-center gap-1 mt-1 sm:mt-1.5 overflow-hidden">
            {product.flowerTypes.slice(0, 1).map((flower, idx) => (
              <span
                key={idx}
                className="text-[9px] sm:text-[10px] text-slate-600 bg-slate-100/90 px-1.5 py-0.5 rounded-md border border-slate-200/60 truncate max-w-[85px] sm:max-w-[120px] whitespace-nowrap"
                title={flower}
              >
                {flower}
              </span>
            ))}
            {product.flowerTypes.length > 1 && (
              <span className="text-[8.5px] sm:text-[9.5px] font-bold text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded-md border border-orange-200/60 shrink-0">
                +{product.flowerTypes.length - 1}
              </span>
            )}
          </div>
        </div>

        {/* Price & Actions: 2 nút đặt bên dưới giá tiền để không bị ép ngang */}
        <div className="mt-2.5 sm:mt-3.5 pt-2 sm:pt-2.5 border-t border-slate-100 flex flex-col gap-2">
          {/* Hàng trên: Giá tiền đỏ cam chuẩn thương mại điện tử - Không bị đổi theo branding */}
          <div className="min-w-0">
            <div
              className={`font-black text-[#ee4d2d] leading-tight fixed-semantic product-price tracking-tight ${
                product.price >= 1000000 ? 'text-[13px] min-[375px]:text-sm sm:text-base' : 'text-sm sm:text-base'
              }`}
            >
              {formatPrice(product.price)}
            </div>
            {featureFlags.canUseFlashSale && product.originalPrice && product.originalPrice > product.price && (
              <div className="text-[10px] sm:text-[11px] text-slate-400 line-through">
                {formatPrice(product.originalPrice)}
              </div>
            )}
          </div>

          {/* Hàng dưới: Chế độ Bán Hàng [Thêm giỏ + Đặt món] vs Chế độ Trưng Bày [Lưu Bộ sưu tập + Tư vấn Zalo] */}
          {featureFlags.canUseCart ? (
          <div className="grid grid-cols-2 gap-1.5 w-full">
            <button
              type="button"
              onClick={handleAddToCartOnly}
              disabled={!product.isAvailable}
              className={`btn-add-cart py-1.5 px-1.5 sm:px-2 rounded-xl border font-bold text-[10px] min-[375px]:text-[11px] sm:text-xs flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer shadow-2xs ${
                !product.isAvailable ? 'opacity-50 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200' : ''
              }`}
              style={product.isAvailable ? {
                borderColor: 'var(--primary-border, rgba(234, 88, 12, 0.35))',
                backgroundColor: 'var(--primary-light, #fff7ed)',
                color: 'var(--primary-color, #ea580c)',
              } : undefined}
              title="Thêm món vào giỏ để chọn tiếp món khác"
            >
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" style={{ color: 'var(--primary-color, #ea580c)' }} />
              <span className="truncate">Thêm giỏ</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.isAvailable}
              className={`btn-buy-now py-1.5 px-1.5 sm:px-2 rounded-xl text-white font-bold text-[10px] min-[375px]:text-[11px] sm:text-xs flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer shadow-sm ${
                !product.isAvailable ? 'opacity-50 cursor-not-allowed bg-slate-400' : ''
              }`}
              style={product.isAvailable ? {
                background: 'linear-gradient(135deg, var(--primary-color, #ea580c) 0%, var(--primary-hover, #c2410c) 100%)',
                boxShadow: '0 4px 14px var(--primary-glow, rgba(234, 88, 12, 0.25))',
              } : undefined}
              title="Đặt món này giao nóng ngay"
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-amber-300 fill-amber-300" />
              <span className="truncate">Đặt món</span>
            </button>
          </div>
          ) : (
          <div className="grid grid-cols-2 gap-1.5 w-full">
            {featureFlags.canUseCollection ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleProductInCollection(product.id);
                }}
                className={`py-1.5 px-1.5 sm:px-2 rounded-xl border font-bold text-[10px] min-[375px]:text-[11px] sm:text-xs flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer shadow-2xs ${
                  isSaved
                    ? 'bg-rose-50 text-rose-700 border-rose-300'
                    : 'bg-orange-50/90 text-orange-800 border-orange-200 hover:bg-orange-100'
                }`}
                title="Lưu món ăn vào Bộ sưu tập trong Tài khoản"
              >
                <Heart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${isSaved ? 'fill-rose-600 text-rose-600' : 'text-rose-500'}`} />
                <span className="truncate">{isSaved ? 'Đã lưu' : 'Bộ sưu tập'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProduct(product);
                }}
                className="py-1.5 px-1.5 sm:px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-bold text-[10px] min-[375px]:text-[11px] sm:text-xs flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer"
              >
                <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">Chi tiết</span>
              </button>
            )}

            <a
              href={zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="py-1.5 px-1.5 sm:px-2 rounded-xl text-white font-bold text-[10px] min-[375px]:text-[11px] sm:text-xs flex items-center justify-center gap-1 active:scale-95 transition-all shadow-sm bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700"
              title="Nhắn Zalo để được Bummi tư vấn chi tiết món ăn"
            >
              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="truncate">Tư vấn</span>
            </a>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};
