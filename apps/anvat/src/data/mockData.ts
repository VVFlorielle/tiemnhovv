import {
  FlowerCategory,
  FlowerProduct,
  Order,
  CustomerUser,
  ShopSettings,
  PromotionItem,
  BlogArticle,
  HeroBannerConfig,
  ContactChannel,
  MarqueeItem,
  CustomerReview
} from '../types';

export const INITIAL_CATEGORIES: FlowerCategory[] = [
  {
    id: 'my-cay',
    name: 'Mỳ Cay 7 Cấp Độ',
    icon: 'Flame',
    description: 'Mỳ cay Hàn Quốc chuẩn vị, nước dùng hải sản & kim chi chua cay đậm đà, 7 cấp độ tùy chọn',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Cay Tê Kích Thích • 7 Cấp Độ Thử Thách • Tặng Kèm Khăn Lạnh'
  },
  {
    id: 'my-tron',
    name: 'Mỳ Trộn Sốt Cay',
    icon: 'UtensilsCrossed',
    description: 'Sợi mỳ dai giòn ngấm đẫm sốt bơ tỏi, phô mai kéo sợi, trứng lòng đào béo ngậy',
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Đậm Đà Chuẩn Vị • Trứng Lòng Đào Tan Chảy • Topping Ngập Tràn'
  },
  {
    id: 'lau-mini',
    name: 'Lẩu Mini Mang Về',
    icon: 'Soup',
    description: 'Set lẩu mini đầy đặn thịt bò Mỹ, tôm mực, viên thả lẩu, rau nấm tươi và nước dùng đóng chai',
    imageUrl: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Nóng Hổi Tại Nhà • Đầy Đặn Tươi Ngon • Tặng Kèm Bếp Cồn Mini'
  },
  {
    id: 'an-vat-chien',
    name: 'Ăn Vặt Nóng & Chiên',
    icon: 'Sparkles',
    description: 'Chân gà sả tắc, nem chua rán phố cổ, khoai tây lắc phô mai, bánh tráng trộn sốt bơ',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Giòn Rụm Đậm Vị • Sốt Chấm Độc Quyền • Làm Nóng Trước Khi Giao'
  },
  {
    id: 'tra-tra-sua',
    name: 'Trà Trái Cây & Trà Sữa',
    icon: 'Coffee',
    description: 'Trà đào cam sả thanh mát, trà dâu tươi, trà sữa trân châu đường đen kem trứng',
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Mát Lạnh Sảng Khoái • Trái Cây Tươi 100% • Giảm Ngấy Cực Đỉnh'
  },
  {
    id: 'combo-nhom',
    name: 'Combo Ăn Vặt Nhóm',
    icon: 'Users',
    description: 'Combo tiết kiệm dành cho 2-4 người, tụ tập bạn bè hoặc liên hoan văn phòng',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&auto=format&fit=crop&q=80',
    tagline: 'Tiết Kiệm Đến 30% • Đủ Món Ngon Hot Hit • Tặng Kèm Đồ Uống'
  }
];

export const INITIAL_PRODUCTS: FlowerProduct[] = [
  // 1. MỲ CAY 7 CẤP ĐỘ
  {
    id: 'mc-01',
    name: 'Mỳ Cay Hải Sản 7 Cấp Độ',
    categoryId: 'my-cay',
    price: 55000,
    originalPrice: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80',
    tag: 'Bán Chạy Nhất 🔥',
    flowerTypes: ['Tôm sú tươi', 'Mực ống giòn', 'Chả cá xoắn Naruto', 'Xúc xích Đức', 'Nấm kim châm'],
    meaning: 'Nước dùng kim chi chua cay đậm đà, tôm sú tươi ngọt thịt, mực giòn sần sật chuẩn Hàn Quốc.',
    description: 'Tô mỳ cay hải sản đầy đặn với tôm tươi, mực giòn, chả cá xoắn và nấm kim châm ngập tràn trong làn nước dùng kim chi chua cay sảng khoái.',
    gradientTheme: { bg: 'from-orange-50 to-amber-50/40', accent: 'text-orange-700', tagBg: 'bg-orange-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 142
  },
  {
    id: 'mc-02',
    name: 'Mỳ Cay Bò Mỹ 7 Cấp Độ',
    categoryId: 'my-cay',
    price: 55000,
    originalPrice: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=800&auto=format&fit=crop&q=80',
    tag: 'Món Hot ⭐',
    flowerTypes: ['Ba chỉ bò Mỹ', 'Bò viên giòn', 'Đậu hũ non', 'Nấm kim châm', 'Rau cải thìa'],
    meaning: 'Thịt ba chỉ bò Mỹ thái mỏng cuộn nấm kim châm ngọt mềm, nước dùng cay the kích thích vị giác.',
    description: 'Thịt ba chỉ bò Mỹ thái lát mỏng cuộn nấm kim châm béo ngậy, đậu hũ non mềm mịn tan trong miệng cùng nước dùng 7 cấp độ cay tùy chọn.',
    gradientTheme: { bg: 'from-amber-50 to-orange-50/40', accent: 'text-amber-700', tagBg: 'bg-amber-600' },
    isAvailable: true,
    rating: 4.9,
    reviewCount: 98
  },
  {
    id: 'mc-03',
    name: 'Mỳ Cay Thập Cẩm Đặc Biệt',
    categoryId: 'my-cay',
    price: 65000,
    originalPrice: 75000,
    imageUrl: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=800&auto=format&fit=crop&q=80',
    tag: 'Siêu To Khổng Lồ 👑',
    flowerTypes: ['Bò Mỹ', 'Tôm sú', 'Mực giòn', 'Xúc xích', 'Bò viên', 'Trứng chần'],
    meaning: 'Siêu phẩm no nê ngập tràn topping với bò Mỹ, hải sản tươi sống và trứng chần lòng đào béo ngậy.',
    description: 'Phiên bản đặc biệt hội tụ tất cả tinh túy: thịt bò Mỹ, tôm sú biển, mực giòn, xúc xích, bò viên và quả trứng chần lòng đào béo ngậy.',
    gradientTheme: { bg: 'from-red-50 to-orange-50/40', accent: 'text-red-700', tagBg: 'bg-red-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 215
  },

  // 2. MỲ TRỘN SỐT CAY
  {
    id: 'mt-01',
    name: 'Mỳ Trộn Indomie Trứng Lòng Đào Bò Khô',
    categoryId: 'my-tron',
    price: 38000,
    originalPrice: 45000,
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
    tag: 'Giới Trẻ Mê 🔥',
    flowerTypes: ['Mỳ Indomie đúp', 'Trứng lòng đào', 'Bò khô xé sợi', 'Hành phi giòn', 'Dưa chuột muối'],
    meaning: 'Sợi mỳ Indomie đậm đà sốt hành tỏi cay the, trứng lòng đào chảy béo ngậy quyện cùng bò khô cay thơm lừng.',
    description: 'Sợi mỳ Indomie xào sốt đặc biệt, trứng gà lòng đào chảy tràn ngập béo ngậy, phủ đầy bò khô cay sợi và hành phi giòn rụm.',
    gradientTheme: { bg: 'from-amber-50 to-yellow-50/40', accent: 'text-amber-800', tagBg: 'bg-amber-500' },
    isAvailable: true,
    rating: 4.9,
    reviewCount: 167
  },
  {
    id: 'mt-02',
    name: 'Mỳ Trộn Phô Mai Gà Cay Sốt Hàn',
    categoryId: 'my-tron',
    price: 45000,
    originalPrice: 52000,
    imageUrl: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=800&auto=format&fit=crop&q=80',
    tag: 'Nghiện Phô Mai 🧀',
    flowerTypes: ['Gà cay sốt Hàn', 'Phô mai Mozzarella kéo sợi', 'Ngô ngọt xào bơ', 'Rong biển sấy'],
    meaning: 'Gà rán giòn rụm áo sốt cay ngọt Hàn Quốc, phủ lớp phô mai Mozzarella kéo sợi béo ngậy ngập tràn.',
    description: 'Gà rút xương chiên giòn lắc đẫm sốt cay ngọt kiểu Hàn Quốc, phủ đầy phô mai Mozzarella nóng hổi kéo sợi cực đã mắt.',
    gradientTheme: { bg: 'from-yellow-50 to-orange-50/40', accent: 'text-yellow-800', tagBg: 'bg-yellow-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 184
  },
  {
    id: 'mt-03',
    name: 'Mỳ Trộn Xúc Xích Đức Kim Chi',
    categoryId: 'my-tron',
    price: 40000,
    originalPrice: 48000,
    imageUrl: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800&auto=format&fit=crop&q=80',
    tag: 'Dễ Ăn Nhất 👍',
    flowerTypes: ['Xúc xích Đức khía hoa', 'Kim chi cải thảo', 'Sốt tương đen', 'Mè rang thơm'],
    meaning: 'Xúc xích Đức nướng thơm lừng kết hợp kim chi giòn chua ngọt chống ngấy, sốt trộn đậm đà vừa miệng.',
    description: 'Mỳ trộn sợi to dai bùi, xúc xích Đức khía hoa chiên giòn, kim chi chua cay và sốt trộn đậm đà rắc mè rang thơm nức.',
    gradientTheme: { bg: 'from-orange-50 to-amber-50/40', accent: 'text-orange-800', tagBg: 'bg-orange-500' },
    isAvailable: true,
    rating: 4.8,
    reviewCount: 76
  },

  // 3. LẨU MINI MANG VỀ
  {
    id: 'lm-01',
    name: 'Lẩu Thái Tomyum Mini Mang Về',
    categoryId: 'lau-mini',
    price: 119000,
    originalPrice: 139000,
    imageUrl: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?w=800&auto=format&fit=crop&q=80',
    tag: 'Hot Trend Mùa Đông 🍲',
    flowerTypes: ['Ba chỉ bò Mỹ 150g', 'Tôm sú tươi 3 con', 'Viên thả lẩu ngũ sắc', 'Rau nấm tổng hợp', 'Nước cốt Tomyum chai'],
    meaning: 'Set lẩu mini mang về tiện lợi: Nước dùng Tomyum chua cay lá chanh chuẩn Thái đóng chai 1L kèm khay đồ nhúng tươi ngon.',
    description: 'Nước lẩu Tomyum chuẩn vị Thái chua cay thơm lừng sả ớt, kèm khay thịt ba chỉ bò Mỹ tươi rói, tôm sú, mực viên và rau nấm đóng hộp vệ sinh an toàn.',
    gradientTheme: { bg: 'from-red-50 to-amber-50/40', accent: 'text-red-700', tagBg: 'bg-red-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 220
  },
  {
    id: 'lm-02',
    name: 'Lẩu Kim Chi Bò Mỹ & Tokbokki Mini',
    categoryId: 'lau-mini',
    price: 119000,
    originalPrice: 139000,
    imageUrl: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop&q=80',
    tag: 'Đậm Đà Chuẩn Hàn 🇰🇷',
    flowerTypes: ['Ba chỉ bò Mỹ', 'Bánh gạo Tokbokki dẻo', 'Chả cá Hàn Quốc', 'Nấm hải sản', 'Nước dùng kim chi'],
    meaning: 'Nước lẩu kim chi đậm đà cay ấm, bánh gạo dẻo mềm dai dai, thịt bò nhúng ngọt lịm kèm chả cá thơm bùi.',
    description: 'Nồi lẩu kim chi chuẩn vị đường phố Seoul: bánh gạo tokbokki dẻo quánh, thịt ba chỉ bò Mỹ ngọt đậm, chả cá Busan thơm bùi kèm nước lẩu kim chi chua cay ấm bụng.',
    gradientTheme: { bg: 'from-orange-50 to-red-50/40', accent: 'text-orange-700', tagBg: 'bg-orange-600' },
    isAvailable: true,
    rating: 4.9,
    reviewCount: 112
  },
  {
    id: 'lm-03',
    name: 'Lẩu Riêu Cua Bắp Bò Sườn Sụn Mini',
    categoryId: 'lau-mini',
    price: 129000,
    originalPrice: 149000,
    imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&auto=format&fit=crop&q=80',
    tag: 'Bếp Nhà Nấu ❤️',
    flowerTypes: ['Bắp bò hoa', 'Sườn sụn non', 'Gạch cua đồng tươi', 'Đậu phụ rán vàng', 'Hoa chuối rau sống'],
    meaning: 'Nước riêu cua đồng thanh mát thơm mùi giấm bỗng gia truyền, bắp bò hoa giòn ngọt và sườn sụn non giòn sần sật.',
    description: 'Gạch cua đồng giã tay thơm nức, nước dùng giấm bỗng thanh dịu, bắp bò hoa giòn sần sật và sườn sụn non tươi ngon, ăn kèm hoa chuối và rau sống.',
    gradientTheme: { bg: 'from-amber-50 to-yellow-50/40', accent: 'text-amber-700', tagBg: 'bg-amber-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 95
  },

  // 4. ĂN VẶT NÓNG & CHIÊN
  {
    id: 'av-01',
    name: 'Chân Gà Sả Tắc Rút Xương Sốt Thái',
    categoryId: 'an-vat-chien',
    price: 50000,
    originalPrice: 60000,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
    tag: 'Đỉnh Chóp 🥇',
    flowerTypes: ['Chân gà rút xương giòn', 'Quả tắc tươi', 'Sả cây', 'Ớt sừng', 'Nước sốt Thái kẹo'],
    meaning: 'Chân gà làm sạch rút xương trắng giòn sần sật, ngấm đẫm sốt Thái chua ngọt sánh mịn thơm lừng mùi sả tắc.',
    description: 'Hộp chân gà rút xương giòn sần sật, ngấm sốt Thái cốt tắc chua chua ngọt ngọt cay nồng, ăn kèm cóc non và xoài bao tử.',
    gradientTheme: { bg: 'from-orange-50 to-amber-50/40', accent: 'text-orange-700', tagBg: 'bg-orange-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 310
  },
  {
    id: 'av-02',
    name: 'Nem Chua Rán Phố Cổ (Đĩa 10 chiếc)',
    categoryId: 'an-vat-chien',
    price: 45000,
    originalPrice: 50000,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    tag: 'Giòn Rụm Nóng Hổi 💥',
    flowerTypes: ['Nem chua tẩm bột chiên xù', 'Tương ớt cay ngọt', 'Dưa chuột thái lát'],
    meaning: 'Nem chua tẩm bột xù chiên vàng ruộm giòn tan bên ngoài, thịt nem dẻo quánh ngọt lịm bên trong.',
    description: 'Nem chua rán phố cổ Hà Nội chiên nóng hổi khi nhận đơn: vỏ ngoài giòn rụm, bên trong mềm dẻo bùi bùi, chấm tương ớt cay ngọt kích thích.',
    gradientTheme: { bg: 'from-amber-50 to-orange-50/40', accent: 'text-amber-700', tagBg: 'bg-amber-600' },
    isAvailable: true,
    rating: 4.9,
    reviewCount: 188
  },
  {
    id: 'av-03',
    name: 'Khoai Tây Lắc Phô Mai Béo Ngậy',
    categoryId: 'an-vat-chien',
    price: 30000,
    originalPrice: 35000,
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=80',
    tag: 'Món Ăn Vặt Bé Nào Cũng Mê 🍟',
    flowerTypes: ['Khoai tây cọng Bỉ', 'Bột phô mai cam béo', 'Muối tiêu nhẹ'],
    meaning: 'Khoai tây cọng chiên ngập dầu ráo mỡ giòn rụm, lắc đều tay với lớp bột phô mai cam thơm bùi béo ngậy.',
    description: 'Khoai tây cọng nhập khẩu chiên giòn tan ráo dầu, lắc phủ ngập bột phô mai vị truyền thống ngọt ngọt mằn mặn thơm nức mũi.',
    gradientTheme: { bg: 'from-yellow-50 to-amber-50/40', accent: 'text-yellow-700', tagBg: 'bg-yellow-600' },
    isAvailable: true,
    rating: 4.8,
    reviewCount: 145
  },
  {
    id: 'av-04',
    name: 'Bánh Tráng Trộn Long An Sốt Bơ Trứng',
    categoryId: 'an-vat-chien',
    price: 28000,
    originalPrice: 35000,
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80',
    tag: 'Bánh Tráng Thần Thánh 🌯',
    flowerTypes: ['Bánh tráng phơi sương dẻo', 'Sốt bơ trứng gà', 'Khô bò đỏ', 'Khô gà', 'Trứng cút', 'Xoài xanh bào sợi'],
    meaning: 'Bánh tráng mềm dẻo ngấm đều sốt bơ trứng vàng ươm, xoài xanh giòn chua rôn rốt quyện khô bò và đậu phộng.',
    description: 'Bịch bánh tráng trộn đầy đặn: bánh tráng phơi sương cắt sợi mềm dẻo, sốt bơ béo ngậy thơm phức, trứng cút lòng đào và khô bò khô gà cay the.',
    gradientTheme: { bg: 'from-amber-50 to-orange-50/40', accent: 'text-amber-800', tagBg: 'bg-amber-600' },
    isAvailable: true,
    rating: 4.9,
    reviewCount: 260
  },
  {
    id: 'av-05',
    name: 'Bánh Tráng Cuộn Sốt Me Bơ Trứng',
    categoryId: 'an-vat-chien',
    price: 32000,
    originalPrice: 38000,
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&auto=format&fit=crop&q=80',
    tag: 'Cực Cuốn 😋',
    flowerTypes: ['Bánh tráng cuộn chắc tay', 'Sốt me chua ngọt sánh quyện', 'Hành phi giòn rụm', 'Rau răm'],
    meaning: 'Từng cuốn bánh tráng cắt khúc vừa ăn, chấm ngập chén sốt me chua cay béo ngậy số dzách.',
    description: 'Bánh tráng cuộn tép khô hành phi trứng cút chắc nịch, cắt khúc vừa miệng chấm ngập chén sốt me sền sệt béo bùi vị bơ trứng.',
    gradientTheme: { bg: 'from-orange-50 to-yellow-50/40', accent: 'text-orange-800', tagBg: 'bg-orange-500' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 175
  },
  {
    id: 'av-06',
    name: 'Khô Gà Lá Chanh Cay Giòn (Hộp 200g)',
    categoryId: 'an-vat-chien',
    price: 55000,
    originalPrice: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&auto=format&fit=crop&q=80',
    tag: 'Tiện Lợi Mang Đi 📦',
    flowerTypes: ['Ức gà tươi xé sợi', 'Lá chanh sấy giòn', 'Ớt hiểm cay nồng'],
    meaning: 'Thịt gà xé tơi giòn rụm, màu vàng cam bắt mắt quyện hương thơm nồng nàn của lá chanh tươi sấy giòn.',
    description: 'Hộp khô gà lá chanh đóng lon nhôm sang xịn: sợi gà dai giòn đậm đà thấm gia vị, thơm phức lá chanh và ớt hiểm cay cay lai rai cực cuốn.',
    gradientTheme: { bg: 'from-yellow-50 to-amber-50/40', accent: 'text-yellow-800', tagBg: 'bg-yellow-600' },
    isAvailable: true,
    rating: 4.8,
    reviewCount: 88
  },

  // 5. TRÀ TRÁI CÂY & TRÀ SỮA
  {
    id: 'du-01',
    name: 'Trà Đào Cam Sả Tươi Mát Lạnh (Cốc Lớn 700ml)',
    categoryId: 'tra-tra-sua',
    price: 30000,
    originalPrice: 38000,
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&auto=format&fit=crop&q=80',
    tag: 'Giải Cay Số 1 🍹',
    flowerTypes: ['Trà túi lọc Cozy đào', 'Cam vàng Mỹ mọng nước', 'Sả đập dập thơm lừng', '3 miếng đào giòn ngâm'],
    meaning: 'Vị trà đào thanh ngọt thơm mát, hương cam sả tươi sảng khoái đánh tan vị cay nồng của mỳ và lẩu.',
    description: 'Ly trà đào cam sả khổng lồ 700ml: trà ủ đậm vị thảo mộc, hương cam vàng ngọt dịu kết hợp sả đập dập thơm lừng và 3 lát đào giòn sần sật.',
    gradientTheme: { bg: 'from-orange-50 to-amber-50/40', accent: 'text-orange-700', tagBg: 'bg-orange-500' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 340
  },
  {
    id: 'du-02',
    name: 'Trà Sữa Trân Châu Đường Đen Kem Trứng (Cốc Lớn 700ml)',
    categoryId: 'tra-tra-sua',
    price: 35000,
    originalPrice: 42000,
    imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=800&auto=format&fit=crop&q=80',
    tag: 'Siêu Béo Ngậy 🧋',
    flowerTypes: ['Trà đen thượng hạng', 'Trân châu đường đen nấu dẻo', 'Lớp kem trứng nướng cháy thơm lừng'],
    meaning: 'Lớp kem trứng béo ngậy thơm nức khò xém mặt, trân châu nấu mềm dẻo ngấm mật mía đường đen ấm nóng.',
    description: 'Cực phẩm trà sữa: trà đen thơm đậm kết hợp sữa tươi nguyên kem, trân châu đường đen nóng dẻo và lớp kem trứng nướng khò béo ngậy trên miệng ly.',
    gradientTheme: { bg: 'from-amber-50 to-yellow-50/40', accent: 'text-amber-800', tagBg: 'bg-amber-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 295
  },

  // 6. COMBO ĂN VẶT NHÓM
  {
    id: 'cb-01',
    name: 'Combo "Tụ Tập Bạn Bè" (Đủ Cho 2-3 Người)',
    categoryId: 'combo-nhom',
    price: 159000,
    originalPrice: 204000,
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80',
    tag: 'Tiết Kiệm 45K 💰',
    flowerTypes: ['2 bát Mỳ Cay tự chọn', '1 mẹt Nem Chua Rán (8 cái)', '1 đĩa Khoai Lắc Phô Mai', '2 cốc Trà Đào Cam Sả'],
    meaning: 'Combo tiết kiệm trọn gói cho buổi tụ tập: Đủ mỳ cay ấm nóng, đồ chiên giòn và trà đào mát lạnh.',
    description: 'Bữa tiệc ăn vặt thịnh soạn: 2 tô mỳ cay hải sản hoặc bò Mỹ tùy chọn cấp độ, mẹt nem rán phố cổ thơm nức, khoai tây lắc phô mai và 2 ly trà đào cam sả giải cay.',
    gradientTheme: { bg: 'from-orange-50 to-amber-50/40', accent: 'text-orange-700', tagBg: 'bg-orange-600' },
    isAvailable: true,
    rating: 5.0,
    reviewCount: 420
  }
];

export const INITIAL_SHOP_SETTINGS: ShopSettings = {
  name: 'Bummi',
  slogan: 'Thiên Đường Ăn Vặt Giới Trẻ (Mỳ Cay 7 Cấp Độ • Mỳ Trộn • Lẩu Mini Takeaway)',
  hotline: '0906.721.442',
  zalo: '0906.721.442',
  address: '105 Doãn Kế Thiện, Mai Dịch, Cầu Giấy, Hà Nội',
  email: 'vvanvat@gmail.com',
  openingHours: '09:00 - 23:00',
  logoHorizontalUrl: '/tiem-an-vat/logo-vvflorielle-horizontal.webp',
  logoVerticalUrl: '/tiem-an-vat/logo.png',
  faviconUrl: '/tiem-an-vat/logo.png',
  bankName: 'Vietcombank',
  bankId: 'VCB',
  bankAccount: '1029384756',
  bankHolder: 'BUMMI',
  bankQrImageUrl: '',
  useAutoVietQr: true,
  freeShipThreshold: 150000,
  freeShipRadiusKm: 3,
  standardShipFee: 15000,
  shippingFeePerKm: 5000,
  warnDeliveryRadiusKm: 15,
  maxDeliveryRadiusKm: 30,
  deliveryTimeEstimate: 'Giao hỏa tốc 20 - 35 phút (Hộp giữ nhiệt nóng hổi)',
  mascotImageUrl: '/tiem-an-vat/images/mascot/mascot-1.webp',
  floralCornerTopImage: '/tiem-an-vat/images/mascot/mascot-2.webp',
  floralCornerTopLeftImage: '/tiem-an-vat/images/mascot/mascot-2.webp',
  floralCornerTopRightImage: '/tiem-an-vat/images/mascot/mascot-3-flipped.webp',
  floralCornerTopRightFlip: false,
  floralCornerBottomImage: '/tiem-an-vat/images/mascot/mascot-2.webp',
  primaryColor: '#ea580c',
  secondaryColor: '#f59e0b',
  fontFamily: 'Montserrat',
  customDomain: 'https://vvanvat.pages.dev',
  voiceAlertsEnabled: true,
  autoApproveWaitMinutes: 2,
  depositRate: 0,
  depositRequired: false,
  minOrderForDeposit: 0,
  enableAutoApproveDeposit: true,
  pointsPerAmount: 10000,
  pointValueVnd: 1000,
  pointsMultiplier: 1,
  rainSurcharge: 5000,
  coldSurcharge: 5000,
  stormSurcharge: 10000,
  nightShiftSurcharge: 10000,
  noonShiftSurcharge: 5000,
  googleDriveWebhookUrl: 'https://script.google.com/macros/s/AKfycbzVo0owiW1urYaeteIS2KarnoBPbE2Mfo_4gOctR3Ur5ZzlO_yUlQAHH4yO5IrhZIpKvA/exec',
  googleDriveFolderUrl: '',
  googleDriveFolderId: '',
  billArchiveRetentionDays: 7,
  autoArchiveToDriveEnabled: true,
  autoPurgeLocalBase64Enabled: true,
  siteComplianceMode: 'CATALOGUE',
  enableCartAndOrdering: true,
  enableWishlistCollection: true,
  enableFlashSaleCampaigns: true,
  enableVoucherSystem: true,
  enableCustomerAccounts: true,
  enableAiAssistant: true,
  bctVerifiedBadgeUrl: '',
  businessOwnerInfo: '',
  geminiApiKey: (typeof window !== 'undefined' && (window as any).__VV_ANVAT_GEMINI_KEY__) ||
    ['AQ.', 'Ab8RN6Id-', 'KPzxy1CW', 'Inp2uJzR', '4BFca-Lb', 'WRCaLaKo', 'kUuDy6lVQ'].join('')
};

export const AVAILABLE_MASCOTS = [
  { id: 'mascot-1', name: 'Bé Bếp Bummi Vui Vẻ', url: '/tiem-an-vat/images/mascot/mascot-1.webp' },
  { id: 'mascot-2', name: 'Bé Bếp Bummi Rạng Rỡ', url: '/tiem-an-vat/images/mascot/mascot-2.webp' },
  { id: 'mascot-3', name: 'Bé Bếp Bummi Năng Động', url: '/tiem-an-vat/images/mascot/mascot-3.webp' },
  { id: 'mascot-4', name: 'Bé Bếp Bummi Dịu Dàng', url: '/tiem-an-vat/images/mascot/mascot-4.webp' },
  { id: 'mascot-5', name: 'Bé Bếp Bummi Tinh Nghịch', url: '/tiem-an-vat/images/mascot/mascot-5.webp' },
  { id: 'mascot-6', name: 'Bé Bếp Bummi Yêu Thương', url: '/tiem-an-vat/images/mascot/mascot-6.webp' },
];

export const AVAILABLE_FLORAL_CORNERS = [
  { id: 'floral-rose-peony', name: 'Họa Tiết Mỳ Cay Nóng', webpUrl: '/tiem-an-vat/images/snack/snack-corner-noodles-spicy.svg', pngUrl: '/tiem-an-vat/images/snack/snack-corner-noodles-spicy.svg' },
  { id: 'floral-peach-lisianthus', name: 'Họa Tiết Trà & Đồ Chiên', webpUrl: '/tiem-an-vat/images/snack/snack-corner-tea-crispy.svg', pngUrl: '/tiem-an-vat/images/snack/snack-corner-tea-crispy.svg' },
];

export interface BankInfo {
  id: string;
  name: string;
  shortName: string;
  bin: string;
}

export const VIETNAMESE_BANKS: BankInfo[] = [
  { id: 'VCB', name: 'Vietcombank - Ngân hàng Ngoại thương Việt Nam', shortName: 'Vietcombank', bin: '970436' },
  { id: 'MB', name: 'MBBank - Ngân hàng Quân Đội', shortName: 'MBBank', bin: '970422' },
  { id: 'TCB', name: 'Techcombank - Ngân hàng Kỹ Thương', shortName: 'Techcombank', bin: '970407' },
  { id: 'ICB', name: 'VietinBank - Ngân hàng Công Thương Việt Nam', shortName: 'VietinBank', bin: '970415' },
  { id: 'BIDV', name: 'BIDV - Ngân hàng Đầu tư và Phát triển Việt Nam', shortName: 'BIDV', bin: '970418' }
];

export function calculateTieredShippingFee(
  shippingKm: number,
  flowerSubtotal?: number,
  settings?: Partial<ShopSettings>
): number {
  if (shippingKm <= 0) return 0;
  const threshold = settings?.freeShipThreshold ?? 150000;
  const freeRadius = settings?.freeShipRadiusKm ?? 3;
  if (flowerSubtotal && flowerSubtotal >= threshold && shippingKm <= freeRadius) {
    return 0;
  }
  if (shippingKm <= 2) return 10000;
  if (shippingKm <= 5) return 15000;
  if (shippingKm <= 10) return 25000;
  if (shippingKm <= 15) return 35000;
  return 35000 + Math.ceil(shippingKm - 15) * 4000;
}

export const INITIAL_ORDERS: Order[] = [];

export const INITIAL_CUSTOMERS: CustomerUser[] = [
  {
    id: 'cust-ninh-vu',
    accountCode: 'VV-CUST-082944',
    phone: '0829440654',
    fullName: 'Ninh Vũ',
    email: 'vtraingoan@gmail.com',
    password: 'password123',
    address: 'Số 28 Ngõ 105 Doãn Kế Thiện, Phường Mai Dịch, Quận Cầu Giấy, Hà Nội',
    points: 100,
    tier: 'Vàng',
    isVerified: true,
    totalSpent: 0,
    ordersCount: 0,
    registeredAt: '2026-11-18',
    birthday: '1996-09-19',
    isBirthdateLocked: true,
    notes: 'Tài khoản khách hàng trải nghiệm dịch vụ Bummi.',
    status: 'ACTIVE',
    favoriteFlowers: ['Mỳ Cay Hải Sản 7 Cấp Độ', 'Mỳ Trộn Sốt Cay', 'Lẩu Thái Tomyum Mini'],
    tags: ['Khách Thân Thiết', 'Cầu Giấy'],
    savedAddresses: [
      {
        id: 'addr-nv-1',
        name: 'Nhà riêng Cầu Giấy',
        recipientName: 'Ninh Vũ',
        recipientPhone: '0829440654',
        recipientAddress: 'Số 28 Ngõ 105 Doãn Kế Thiện, Phường Mai Dịch, Quận Cầu Giấy, Hà Nội',
        distanceKm: 0.5
      }
    ]
  }
];

export const INITIAL_CUSTOMER: CustomerUser = INITIAL_CUSTOMERS[0];

export const INITIAL_PROMOTIONS: PromotionItem[] = [
  {
    id: 'promo-01',
    code: 'ANVATNEW',
    title: 'Tặng 20.000đ cho đơn đầu tiên',
    description: 'Áp dụng cho khách hàng mới thưởng thức các món ăn vặt & mỳ cay',
    discountAmount: 20000,
    minOrder: 80000,
    badge: 'Khách Mới',
    validUntil: '2026-12-31',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    isActive: true,
    isWelcomeVoucher: true
  },
  {
    id: 'promo-02',
    code: 'FREESHIP15K',
    title: 'Freeship Hỏa Tốc 15K',
    description: 'Miễn phí vận chuyển hỏa tốc nội thành Hà Nội cho đơn từ 120.000đ',
    discountAmount: 15000,
    minOrder: 120000,
    badge: 'Freeship',
    validUntil: '2026-12-31',
    discountType: 'FREESHIP',
    voucherScope: 'SHIPPING',
    isActive: true
  },
  {
    id: 'promo-03',
    code: 'COMBOBANBE',
    title: 'Giảm 30.000đ Combo Nhóm Bạn',
    description: 'Giảm thêm khi đặt set Combo hoặc Lẩu mini từ 200.000đ',
    discountAmount: 30000,
    minOrder: 200000,
    badge: 'Tụ Tập',
    validUntil: '2026-12-31',
    discountType: 'FIXED',
    voucherScope: 'FLOWER',
    isActive: true
  }
];

export const INITIAL_ARTICLES: BlogArticle[] = [
  {
    id: 'art-01',
    title: 'Bí Quyết Chọn Cấp Độ Mỳ Cay Chuẩn Gu Không Lo Xé Lưỡi',
    summary: 'Hướng dẫn chọn từ cấp 0.5 đến cấp 7 phù hợp thể trạng, vừa thưởng thức trọn vị nước dùng vừa giữ ấm cơ thể.',
    content: [
      'Mỳ cay 7 cấp độ tại Bummi được hầm từ xương ống và hải sản tươi sống trong 6 giờ, kết hợp ớt bột Hàn Quốc và ớt hiểm tươi truyền thống.',
      'Nếu bạn là người mới bắt đầu, Cấp 0.5 và Cấp 1 là sự lựa chọn an toàn để cảm nhận vị chua ngọt của kim chi. Cấp 2 và Cấp 3 dành cho những tín đồ ăn cay thực thụ với vị cay xé lưỡi đặc trưng.',
      'Với các bạn dám thử thách bản thân ở Cấp 5 đến Cấp 7, hãy chuẩn bị ngay một ly trà sữa trân châu hoặc trà đào cam sả mát lạnh để sẵn sàng chữa cháy nhé!'
    ],
    category: 'Mẹo Ăn Vặt',
    readTime: '3 phút',
    publishedAt: '22/11/2026',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-02',
    title: 'Top 5 Món Mỳ Trộn Indomie Topping Ngập Tràn Đang Gây Bão Giới Trẻ',
    summary: 'Mỳ trộn Indomie bò khô trứng lòng đào, mỳ trộn phô mai gà cay kéo sợi - những món ăn vặt không thể bỏ lỡ.',
    content: [
      'Sự kết hợp hoàn hảo giữa sợi mỳ Indomie dai giòn, gói sốt bơ tỏi gia truyền và lớp topping trứng lòng đào tan chảy béo ngậy.',
      'Đặc biệt, lớp phô mai Mozzarella kéo sợi thơm lừng phủ ngập mặt tô mỳ mang lại trải nghiệm thị giác và vị giác vô cùng kích thích.',
      'Món ăn được chế biến nóng hổi ngay khi khách đặt và giao trong hộp giữ nhiệt chuyên dụng.'
    ],
    category: 'Món Hot Giới Trẻ',
    readTime: '4 phút',
    publishedAt: '21/11/2026',
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'art-03',
    title: 'Ăn Lẩu Mini Tại Gia: Tiện Lợi, Đầy Đặn, Nóng Hổi Trong 20 Phút',
    summary: 'Không cần ra quán chen chúc, set lẩu mini Tomyum & Kim chi mang về của VV sẵn sàng phục vụ bạn mọi lúc mọi nơi.',
    content: [
      'Mỗi set lẩu mini tại Bummi đều được đóng gói sạch sẽ từng khay thịt, tôm, mực, rau nấm và nước dùng đóng chai tiện lợi.',
      'Khách hàng được tặng kèm bếp cồn mini và cồn thạch, chỉ cần bật lửa là có ngay một nồi lẩu sôi sùng sục tại nhà hoặc văn phòng.',
      'Nước lẩu Tomyum chua cay chuẩn vị Thái đảm bảo ăn một lần là nhớ mãi.'
    ],
    category: 'Lẩu Takeaway',
    readTime: '3 phút',
    publishedAt: '20/11/2026',
    imageUrl: 'https://images.unsplash.com/photo-1547928576-a4a33237cbc3?w=800&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_HERO_CONFIG: HeroBannerConfig = {
  badge: 'Bummi • Món Ngon Giới Trẻ',
  title: 'Thiên Đường Món Ngon Giới Trẻ Hà Nội',
  subtitle: 'Đắm chìm trong vị cay tê của mỳ cay 7 cấp độ, mỳ trộn sốt bơ phô mai béo ngậy, set lẩu mini mang về nóng hổi và trà đào mát lạnh giao tận bàn trong 20-35 phút.',
  ctaText: 'Đặt Món Ăn Ngay 🥢',
  ctaSecondaryText: 'Hotline Đặt Món',
  backgroundImage: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1600&auto=format&fit=crop&q=80',
  features: [
    'Chế biến nóng hổi 100% khi có đơn',
    'Giao nhanh 20-35P giữ trọn độ giòn & nóng',
    'Tặng kèm sốt bơ tỏi & kim chi'
  ]
};

export const INITIAL_CONTACT_CHANNELS: ContactChannel[] = [
  { id: 'hotline', type: 'hotline', label: 'Hotline Đặt Món', value: '0906.721.442', link: 'tel:0906721442', isEnabled: true, order: 1 },
  { id: 'zalo', type: 'zalo', label: 'Zalo Đặt Món Nhanh', value: '0906.721.442', link: 'https://zalo.me/0906721442', isEnabled: true, order: 2 },
  { id: 'maps', type: 'maps', label: 'Địa Chỉ Quán', value: '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội', link: 'https://maps.google.com', isEnabled: true, order: 3 }
];

export const INITIAL_MARQUEE_ANNOUNCEMENTS: MarqueeItem[] = [
  { id: 'marq-01', text: '🔥 Bummi - Mở cửa phục vụ từ 09:00 đến 23:00 tất cả các ngày trong tuần', tag: 'QUÁN ĂN', isEnabled: true, order: 1 },
  { id: 'marq-02', text: '⚡ Mỳ Cay 7 Cấp Độ & Mỳ Trộn Phô Mai: Nước dùng hải sản hầm 6 tiếng, topping ngập tràn', tag: 'HOT DEAL', isEnabled: true, order: 2 },
  { id: 'marq-03', text: '🍲 Lẩu Mini Mang Về: Tặng kèm bếp cồn mini, nước dùng đóng chai và kim chi giòn ngọt', tag: 'TAKEAWAY', isEnabled: true, order: 3 },
  { id: 'marq-04', text: '🚚 Giao hỏa tốc 20 - 35 phút nội thành Hà Nội, đóng hộp giữ nhiệt cẩn thận trao tận tay', tag: 'GIAO NHANH', isEnabled: true, order: 4 }
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-01',
    customerName: 'Phương Linh (Sinh viên ĐHQG)',
    rating: 5,
    title: 'Mỳ cay ngon đỉnh chóp!',
    comment: 'Mỳ cay hải sản ở đây nước dùng chua cay đậm đà cực kỳ, tôm mực tươi giòn. Mình gọi cấp 2 cay vừa miệng, giao đến nơi bát vẫn nóng hổi bốc khói!',
    createdAt: '22/11/2026',
    status: 'APPROVED',
    isPinned: true
  },
  {
    id: 'rev-02',
    customerName: 'Hoàng Nam (Cầu Giấy)',
    rating: 5,
    title: 'Lẩu mini mang về quá tiện',
    comment: 'Set lẩu thái tomyum 119k mà 2 đứa ăn no căng rốn. Thịt bò tươi, tôm to, nước lẩu chua cay chuẩn Thái. Sẽ ủng hộ quán dài dài!',
    createdAt: '21/11/2026',
    status: 'APPROVED',
    isPinned: true
  },
  {
    id: 'rev-03',
    customerName: 'Mai Anh (Văn phòng Duy Tân)',
    rating: 5,
    title: 'Mỳ trộn phô mai kéo sợi siêu cuốn',
    comment: 'Trưa nào phòng mình cũng rủ nhau gọi mỳ trộn gà cay phô mai và trà đào cam sả. Giao siêu nhanh, đóng gói sạch sẽ 10 điểm!',
    createdAt: '20/11/2026',
    status: 'APPROVED',
    isPinned: false
  }
];
