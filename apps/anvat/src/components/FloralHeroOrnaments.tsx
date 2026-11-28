import React from 'react';
import { useStore } from '../context/StoreContext';

/**
 * Mascot Corner Ornaments for Hero Header
 * Top Left: Mascot 2 (Bé Bếp Rạng Rỡ)
 * Top Right: Mascot 3 (Bé Bếp Năng Động)
 */

export const FloralCornerTopLeft: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  let leftImage = src || settings.floralCornerTopLeftImage || settings.floralCornerTopImage;
  if (!leftImage || leftImage === 'none' || leftImage.includes('/floral/')) {
    leftImage = '/tiem-an-vat/images/mascot/mascot-2.webp';
  }
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={leftImage}
        alt="Linh vật góc trái"
        className="w-full h-full object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
};

export const FloralCornerTopRight: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  let rightImage = src || settings.floralCornerTopRightImage || settings.floralCornerTopImage;
  if (!rightImage || rightImage === 'none' || rightImage.includes('/floral/')) {
    rightImage = '/tiem-an-vat/images/mascot/mascot-3-flipped.webp';
  }
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={rightImage}
        alt="Linh vật góc phải"
        className="w-full h-full object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
};

export const FloralCornerBottomLeft: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const imgSrc = src || settings.floralCornerBottomImage || '/tiem-an-vat/images/snack/snack-corner-noodles-spicy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc dưới trái"
        className="w-full h-full object-contain -scale-y-100 opacity-60"
      />
    </div>
  );
};

export const FloralCornerBottomRight: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const imgSrc = src || settings.floralCornerBottomImage || '/tiem-an-vat/images/snack/snack-corner-tea-crispy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc dưới phải"
        className="w-full h-full object-contain -scale-x-100 -scale-y-100 opacity-60"
      />
    </div>
  );
};

/**
 * Gentle floating warm culinary amber sparks & steam embers in hero background
 */
export const FloatingPetals: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute top-1/4 left-1/6 w-3 h-4 bg-gradient-to-br from-orange-300/40 to-amber-400/20 rounded-full blur-[0.5px] rotate-45 animate-pulse" />
      <div className="absolute top-1/3 right-1/5 w-4 h-5 bg-gradient-to-br from-amber-300/40 to-yellow-300/20 rounded-full blur-[0.5px] -rotate-12 animate-pulse" style={{ animationDelay: '1.2s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-gradient-to-br from-orange-400/30 to-red-400/10 rounded-full blur-[0.5px] rotate-12 animate-pulse" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-1/3 right-1/4 w-3.5 h-4 bg-gradient-to-br from-amber-400/35 to-orange-300/20 rounded-full blur-[0.5px] rotate-45 animate-pulse" style={{ animationDelay: '1.8s' }} />
    </div>
  );
};
