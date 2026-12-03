import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Sparkles,
  X,
  Send,
  Volume2,
  PhoneCall,
  ShoppingBag,
  HelpCircle,
  MessageCircle,
  UtensilsCrossed,
  ChevronRight,
  ShieldCheck,
  Truck,
  Gift,
  Move
} from 'lucide-react';

interface MascotMessage {
  id: string;
  sender: 'mascot' | 'user';
  text: string;
  time: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const FAQ_CHIPS = [
  {
    q: 'Giao đồ ăn trong bao lâu?',
    a: 'Bummi giao nhanh chỉ từ 20 đến 35 phút tại nội thành Hà Nội. Mọi món ăn đều được đóng hộp giữ nhiệt cẩn thận, tách nước dùng riêng và tặng kèm sốt bơ tỏi, kim chi giòn ngon bạn nhé! 🍜'
  },
  {
    q: 'Chọn cấp độ cay thế nào?',
    a: 'Quán có 7 cấp độ mỳ cay: Cấp 0 (không cay cho bạn thích vị thanh ngọt), Cấp 1 (cay the nhẹ dễ ăn), Cấp 2 (cay vừa chuẩn vị Hàn, được ưa chuộng nhất), Cấp 3 (cay xé lưỡi cho cao thủ), Cấp 5-7 (thử thách bản lĩnh cực hạn)! 🌶️'
  },
  {
    q: 'Đồ ăn có đảm bảo vệ sinh?',
    a: 'Bummi cam kết 100% nguyên liệu tươi mới nhập trong ngày: thịt bò Mỹ, tôm mực tươi giòn, rau củ sạch. Đồ chiên sử dụng dầu mới ráo dầu, đạt chuẩn an toàn vệ sinh thực phẩm!'
  },
  {
    q: 'Phí ship & mã giảm giá?',
    a: 'Đơn từ 150.000đ trong bán kính 3km được Miễn Phí Vận Chuyển (Freeship)! Bạn nhớ áp dụng mã ANVATNEW giảm 20k cho khách mới và FREESHIP15K nhé!'
  },
  {
    q: 'Lẩu mini mang về có tặng bếp?',
    a: 'Có bạn nha! Mỗi set lẩu mini mang về đều được quán tặng kèm bếp cồn mini, cồn thạch và nước dùng đóng chai tiện lợi, chỉ cần châm lửa là sôi sùng sục ngay tại phòng trọ hoặc công ty!'
  },
  {
    q: 'Đặc quyền Hội viên & Tích điểm?',
    a: 'Mỗi 10.000đ khi đặt món bạn được tích lũy 1 điểm thưởng. Điểm thưởng dùng để đổi mã Freeship 100%, voucher giảm giá và nhận quà sinh nhật bất ngờ!'
  },
  {
    q: 'Địa chỉ quán ở đâu?',
    a: 'Bummi tọa lạc tại 105 Doãn Kế Thiện, Cầu Giấy, Hà Nội. Quán mở cửa đón khách và nhận ship từ 09:00 đến 23:00 tất cả các ngày trong tuần nhé!'
  }
];

const SHOWCASE_FAQ_CHIPS = [
  {
    q: 'Chọn cấp độ cay thế nào?',
    a: 'Quán có 7 cấp độ mỳ cay: Cấp 0 (không cay), Cấp 1 (cay the nhẹ), Cấp 2 (cay vừa chuẩn vị Hàn, được ưa chuộng nhất), Cấp 3 (cay xé lưỡi), Cấp 5-7 (thử thách cực hạn)! 🌶️'
  },
  {
    q: 'Đồ ăn có đảm bảo vệ sinh?',
    a: 'Bummi cam kết 100% nguyên liệu tươi mới nhập trong ngày: thịt bò Mỹ, tôm mực tươi giòn, rau củ sạch đạt chuẩn an toàn vệ sinh thực phẩm!'
  },
  {
    q: 'Lẩu mini mang về có gì đặc biệt?',
    a: 'Mỗi set lẩu mini đều đầy đặn bò Mỹ, hải sản, rau nấm và nước dùng chua cay chuẩn vị Tomyum / Kim chi giòn ngọt.'
  },
  {
    q: 'Địa chỉ quán ở đâu?',
    a: 'Bummi tọa lạc tại 105 Doãn Kế Thiện, Cầu Giấy, Hà Nội. Quán mở cửa từ 09:00 đến 23:00 tất cả các ngày trong tuần. Bạn có thể bấm mục Liên Hệ để xem bản đồ chỉ đường nhé!'
  }
];

const MASCOT_TIPS = [
  '🍜 Bummi chào bạn nha! Món ngon đang sẵn sàng nè! 😋',
  '⚡ Giao hỏa tốc 20 - 35 phút nóng hổi nội thành Hà Nội!',
  '🌶️ Thử thách Mỳ cay 7 cấp độ và Mỳ trộn phô mai kéo sợi cực đỉnh!',
  '🍲 Lẩu mini mang về: Đầy đặn thịt tôm, tặng kèm bếp cồn tiện lợi!',
  '🎁 Nhập mã ANVATNEW giảm ngay 20.000đ cho đơn đầu tiên!',
  '🧋 Cậu cần gợi ý món ngon hay cấp độ cay? Chạm vào tớ nhé! 💬'
];

const SHOWCASE_MASCOT_TIPS = [
  '🍜 Bummi chào bạn nha! Thực đơn đa dạng đang chờ bạn khám phá! 😋',
  '🌶️ Khám phá Mỳ cay 7 cấp độ và Mỳ trộn phô mai kéo sợi cực đỉnh!',
  '🍲 Set Lẩu mini Tomyum & Kim chi đầy đặn thịt tôm tươi ngon!',
  '❤️ Bấm "Bộ sưu tập" để lưu món ngon yêu thích vào tài khoản của bạn!',
  '🧋 Cậu cần gợi ý món ngon hay cấp độ cay? Chạm vào tớ nhé! 💬'
];

export const MascotAssistant: React.FC = () => {
  const {
    settings,
    testCuteVoice,
    setIsCartOpen,
    currentView,
    setCurrentView,
    setAuthModalMode,
    setIsAuthModalOpen,
    weatherState,
    featureFlags
  } = useStore();
  const isShowcaseMode = !featureFlags.canUseCart;
  const activeFaqs = isShowcaseMode ? SHOWCASE_FAQ_CHIPS : FAQ_CHIPS;

  const [isOpen, setIsOpen] = useState(false);
  // On mobile screens (< 768px), do not auto-show speech bubble to prevent covering hero content
  const [showBubble, setShowBubble] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false
  );
  const [tipIndex, setTipIndex] = useState(0);

  // Dynamic Mascot Tips (Includes Real-time Weather Sync from Admin)
  const activeTips = useMemo(() => {
    const list = isShowcaseMode ? [...SHOWCASE_MASCOT_TIPS] : [...MASCOT_TIPS];
    if (!isShowcaseMode) {
      if (weatherState?.condition === 'rain') {
        list.unshift('🌧️ Hà Nội đang mưa gió, bạn nhớ giữ ấm nha! Quán bọc hộp giữ nhiệt kỹ lưỡng ship nóng tận tay nhé! 🍜');
      } else if (weatherState?.condition === 'cold') {
        list.unshift('❄️ Trời Hà Nội đang lạnh, làm tô mỳ cay xì xụp hay nồi lẩu mini nghi ngút khói là ấm bụng ngay nè! 🍲');
      } else if (weatherState?.condition === 'storm') {
        list.unshift('⛈️ Ngoài trời đang mưa bão, bạn chỉ cần ở nhà đặt món, shipper quán bọc kín giao an toàn nhé! ⚡');
      }
    }
    return list;
  }, [weatherState?.condition, isShowcaseMode]);
  const [inputText, setInputText] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [messages, setMessages] = useState<MascotMessage[]>(() => [
    {
      id: 'msg-1',
      sender: 'mascot',
      text: !featureFlags.canUseCart
        ? 'Chào bạn nha! Mình là Bé Bếp Bummi 🍜 - Trợ lý của Bummi. Bạn cần mình giới thiệu món ngon, tư vấn cấp độ mỳ cay hay chỉ đường tới quán nè?'
        : 'Chào bạn nha! Mình là Bé Bếp Bummi 🍜 - Trợ lý của Bummi. Bạn cần mình gợi ý món ngon hot hit, chọn cấp độ mỳ cay hay thông tin ship nóng nè?',
      time: 'Vừa xong'
    }
  ]);

  const getMascotSize = (w: number) => (w >= 640 ? 80 : 64);

  // Initial draggable position (Mid-left safe zone on < 1024px, left-center on Desktop)
  const getDefaultPos = () => {
    if (typeof window === 'undefined') return { x: 12, y: 340 };
    const h = window.innerHeight;
    const isCompact = window.innerWidth < 1024;
    return {
      x: 12,
      y: isCompact
        ? Math.max(115, Math.min(Math.round(h * 0.48), h - 235))
        : Math.max(80, Math.round((h - 80) / 2)),
    };
  };

  const [pos, setPos] = useState(getDefaultPos);
  const [dimensions, setDimensions] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 375,
    height: typeof window !== 'undefined' ? window.innerHeight : 667,
  }));
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const hasUserMovedRef = useRef(false);
  const lastToggleTimeRef = useRef(0);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, initialX: 0, initialY: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll messages in chat drawer
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Keep mascot cleanly positioned & inside viewport on window resize
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = getMascotSize(w);
      setDimensions({ width: w, height: h });
      if (!hasUserMovedRef.current) {
        setPos(getDefaultPos());
      } else {
        setPos((prev) => ({
          x: Math.max(10, Math.min(prev.x, Math.max(10, w - size - 10))),
          y: Math.max(70, Math.min(prev.y, Math.max(70, h - size - 90))),
        }));
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Speech bubble cycling: rotates every 14s, visible for 4.5s, hides on page scroll
  useEffect(() => {
    // Only auto-show tip bubble on desktop (>=768px) and NOT on Customer Portal
    if (typeof window !== 'undefined' && (window.innerWidth < 768 || (currentView as string) === 'customer')) {
      setShowBubble(false);
      return;
    }

    let hideTimer: any = setTimeout(() => {
      setShowBubble(false);
    }, 4500);

    const cycleInterval = setInterval(() => {
      if (!isOpen && (currentView as string) !== 'customer' && (typeof window === 'undefined' || window.innerWidth >= 768)) {
        setTipIndex((prev) => (prev + 1) % activeTips.length);
        setShowBubble(true);
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
          setShowBubble(false);
        }, 4500);
      }
    }, 14000);

    const handleScroll = () => {
      setShowBubble(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (hideTimer) clearTimeout(hideTimer);
      clearInterval(cycleInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen, currentView]);

  // Pointer drag event handler (Compatible with Mouse & Touch, matching phototiinlove)
  const handlePointerDown = (e: React.PointerEvent) => {
    // If clicked inside chat modal or close buttons, do not trigger drag
    if ((e.target as HTMLElement).closest('.mascot-modal-card')) return;

    isDraggingRef.current = true;
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      initialX: pos.x,
      initialY: pos.y,
    };

    const handlePointerMove = (moveEvt: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = moveEvt.clientX - dragStartRef.current.mouseX;
      const dy = moveEvt.clientY - dragStartRef.current.mouseY;

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasMovedRef.current = true;
        hasUserMovedRef.current = true;
      }

      const size = getMascotSize(window.innerWidth);
      const newX = Math.max(10, Math.min(window.innerWidth - size - 10, dragStartRef.current.initialX + dx));
      const newY = Math.max(70, Math.min(window.innerHeight - size - 90, dragStartRef.current.initialY + dy));
      setPos({ x: newX, y: newY });
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      // If dragged, set a small timestamp to suppress false click trigger
      if (hasMovedRef.current) {
        lastToggleTimeRef.current = Date.now();
      }
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  const handleMascotClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    const now = Date.now();
    // Debounce guard: strictly prevent dual-fire / rapid double click within 350ms
    if (now - lastToggleTimeRef.current < 350) {
      return;
    }

    // Only toggle if not dragged
    if (!hasMovedRef.current) {
      lastToggleTimeRef.current = now;
      setIsOpen((prev) => !prev);
      setShowBubble(false);
    }
  };

  const handleSendQuestion = (questionText: string, predefinedAnswer?: string) => {
    if (!questionText.trim()) return;

    const userMsg: MascotMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: questionText.trim(),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Generate response (Supports Gemini 1.5 Flash when API key is configured)
    const runResponse = async () => {
      let replyText = predefinedAnswer;

      if (!replyText && settings?.geminiApiKey) {
        setIsAiThinking(true);
        try {
          const systemPrompt = `Bạn là Bé Vui Vẻ 🍜 - Trợ lý ẩm thực AI siêu sành ăn, thân thiện và am hiểu tường tận về các món ăn vặt giới trẻ của "Bummi" (Hà Nội, Hotline/Zalo: ${settings.hotline || '0906.721.442'}, Địa chỉ: ${settings.address || '105 Doãn Kế Thiện, Cầu Giấy, Hà Nội'}).
Đặc điểm trả lời của Bé Vui Vẻ:
- Xưng hô trẻ trung, nhiệt tình: "Bé Vui Vẻ chào bạn nè 🍜", "Bummi xin chào bạn nha!", dùng emoji đồ ăn hấp dẫn (🍜, 🥘, 🍢, 🧋, 🌶️).
- Am hiểu món ăn: Mỳ cay 7 cấp độ (từ cấp 0 đến cấp 7), Mỳ trộn Indomie phô mai trứng lòng đào, Lẩu mini mang về (Lẩu Thái Tomyum, Lẩu Kim Chi), Chân gà sả tắc, Nem chua rán, Bánh tráng trộn sốt bơ, Trà đào cam sả, Trà sữa trân châu.
- Tư vấn chọn cấp độ cay phù hợp khẩu vị khách (Cấp 1-2 cho bạn ăn cay vừa, Cấp 3-5 cho cao thủ ăn cay).
- Gợi ý combo tiết kiệm cho nhóm bạn, cặp đôi, liên hoan lớp/văn phòng.
- Trả lời súc tích, ấm áp, dưới 100 từ, tự nhiên và mời gọi order nóng hổi.`;

          const chatModels = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-flash-latest', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash'];
          for (const model of chatModels) {
            try {
              const resp = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${settings.geminiApiKey}`,
                {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    system_instruction: {
                      parts: [{ text: systemPrompt }]
                    },
                    contents: [
                      {
                        role: 'user',
                        parts: [{ text: questionText }]
                      }
                    ],
                    generationConfig: {
                      temperature: 0.7,
                      maxOutputTokens: 250
                    }
                  })
                }
              );

              if (resp.ok) {
                const data = await resp.json();
                const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (aiText) {
                  replyText = aiText.trim();
                  break;
                }
              }
            } catch (err) {
              console.warn(`Gemini AI fallback on model ${model}:`, err);
            }
          }
        } catch (err) {
          console.warn('Gemini AI fallback:', err);
        } finally {
          setIsAiThinking(false);
        }
      }

      if (!replyText) {
        const lower = questionText.toLowerCase();
        const matchedFaq = activeFaqs.find((f) =>
          lower.includes(f.q.toLowerCase().slice(0, 8)) ||
          (lower.includes('ship') && f.q.includes('ship')) ||
          (lower.includes('giao') && f.q.includes('bao lâu')) ||
          (lower.includes('tươi') && f.q.includes('tươi')) ||
          (lower.includes('cọc') && f.q.includes('VietQR')) ||
          (lower.includes('tặng') && f.q.includes('tặng')) ||
          (lower.includes('điểm') && f.q.includes('Hội viên')) ||
          (lower.includes('địa chỉ') && f.q.includes('ở đâu'))
        );

        if (matchedFaq) {
          replyText = matchedFaq.a;
        } else if (lower.includes('giá') || lower.includes('bao nhiêu')) {
          replyText = 'Món ăn tại Bummi có mức giá học sinh - sinh viên cực kỳ hợp lý chỉ từ 28.000đ đến 159.000đ cho các set lẩu mini và combo nhóm bạn. Bạn có thể xem thực đơn chi tiết ngay trên web nha! 🍜';
        } else if (lower.includes('hotline') || lower.includes('liên hệ') || lower.includes('sđt') || lower.includes('zalo')) {
          replyText = isShowcaseMode
            ? `Hotline và Zalo tư vấn của Bummi là: ${settings.hotline}. Bạn có thể bấm gọi ngay hoặc ghé mục Liên Hệ để được quán hỗ trợ nhé!`
            : `Hotline và Zalo đặt món hỏa tốc của quán là: ${settings.hotline}. Bạn có thể bấm gọi ngay hoặc nhắn tin để quán chuẩn bị món nóng hổi giao ngay nha!`;
        } else {
          replyText = isShowcaseMode
            ? `Cảm ơn bạn đã hỏi nè! Bé Bếp Bummi ghi nhận câu hỏi "${questionText}". Bạn có thể xem thực đơn hoặc liên hệ quán qua Hotline: ${settings.hotline} nha! 🍜`
            : `Cảm ơn bạn đã hỏi nè! Bé Vui Vẻ ghi nhận câu hỏi "${questionText}". Bummi luôn sẵn sàng phục vụ món ngon nóng hổi và ship nhanh qua Hotline: ${settings.hotline} nha! 🍜`;
        }
      }

      const botMsg: MascotMessage = {
        id: `bot-${Date.now()}`,
        sender: 'mascot',
        text: replyText,
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    };

    runResponse();
  };

  const handleSpeakMessage = (text: string) => {
    testCuteVoice(text);
  };

  // Determine if mascot is in the right half of the screen
  const isRightSide = pos.x > (typeof window !== 'undefined' ? window.innerWidth / 2 : 500);

  // Check screen width
  const isMobile = dimensions.width < 640;

  // Comfortable chat card dimensions:
  // Mobile: full-width feel with comfortable padding, max width 360px
  const cardWidth = isMobile ? Math.min(dimensions.width - 32, 360) : 380;
  // Mobile height: comfortable size (480px, capped at viewport height - 110 to ensure room for the flying mascot above)
  const maxAvailableCardHeight = Math.max(340, dimensions.height - 110);
  const cardHeight = isMobile ? Math.min(480, maxAvailableCardHeight) : 520;

  // Center the card on mobile
  const mobileCardLeft = Math.max(16, Math.round((dimensions.width - cardWidth) / 2));
  // Place card vertically: centered if screen is tall enough, but top is at least 74px so the mascot sits cleanly above it
  const mobileCardTop = Math.max(74, Math.round((dimensions.height - cardHeight) / 2));

  // Mascot dynamic position:
  // When chat opens on mobile, mascot smoothly flies to top-left OUTSIDE the chat frame!
  // X: aligned with card's left edge
  // Y: sits directly above the card's top edge (mobileCardTop - 68px)
  const targetX = isMobile && isOpen ? mobileCardLeft : pos.x;
  const targetY = isMobile && isOpen ? Math.max(6, mobileCardTop - 68) : pos.y;

  // Calculate smart desktop position for the chat window
  const chatLeft = Math.max(16, Math.min(dimensions.width - 400, isRightSide ? pos.x - 390 : pos.x + 80));
  const chatTop = Math.max(70, Math.min(dimensions.height - 540, pos.y - 180));

  const mascotSrc = (settings.mascotImageUrl || '/bummi/images/mascot/mascot-1.webp').replace(/\.png$/i, '.webp');

  return (
    <>
      {/* 1. DRAGGABLE FLOATING AI MASCOT (Matching phototiinlove) */}
      <div
        className={`floating-mascot-wrapper fixed ${isOpen ? 'z-[95]' : 'z-40'} select-none touch-none flex items-center cursor-pointer group`}
        style={{
          left: `${targetX}px`,
          top: `${targetY}px`,
          touchAction: 'none',
          transition: isDragging
            ? 'none'
            : 'left 0.35s cubic-bezier(0.16, 1, 0.3, 1), top 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onPointerDown={handlePointerDown}
        onClick={handleMascotClick}
      >
        {/* Floating Greeting Speech Bubble (Dynamic Left / Right depending on screen position) */}
        {!isOpen && showBubble && (currentView as string) !== 'customer' && (
          <div
            onClick={handleMascotClick}
            className={`absolute top-1/2 -translate-y-1/2 w-64 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-emerald-300 shadow-xl text-xs text-slate-800 cursor-pointer animate-in fade-in zoom-in-95 duration-200 group hover:border-emerald-500 z-10 ${
              isRightSide ? 'right-full mr-3.5' : 'left-full ml-3.5'
            }`}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center text-[10px]"
            >
              ×
            </button>
            <div className="flex items-center gap-1 text-[11px] font-bold text-orange-800 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              <span>Bé Bếp Bummi</span>
            </div>
            <p className="text-[11px] text-slate-700 leading-snug">
              {activeTips[tipIndex % activeTips.length]}
            </p>

            {/* Bubble arrow pointing towards mascot */}
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white/95 border-orange-300 rotate-45 ${
                isRightSide
                  ? '-right-1.5 border-t border-r'
                  : '-left-1.5 border-b border-l'
              }`}
            />
          </div>
        )}

        {/* Transparent Floating Mascot (NO Circular Container / Always shows brand logo) */}
        <div
          onClick={handleMascotClick}
          className="relative group cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
          title="Trợ lý ảo Bummi (Bấm để trò chuyện)"
        >
          {/* Always display the transparent mascot logo with dynamic buoyant floating & swaying animation */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center select-none animate-mascot-float">
            <img
              src={mascotSrc}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/bummi/images/mascot/mascot-1.webp';
              }}
              alt="Linh vật AI Bummi"
              className={`w-full h-full object-contain pointer-events-none filter drop-shadow-[0_6px_16px_rgba(234,88,12,0.28)] transition-all duration-300 ${
                isOpen ? 'scale-105 drop-shadow-[0_8px_20px_rgba(234,88,12,0.45)]' : ''
              }`}
            />
          </div>

          {/* Online status indicator dot (Orange when idle, pulsing amber when chat is active) */}
          <span
            className={`absolute top-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm flex items-center justify-center pointer-events-none transition-colors duration-300 ${
              isOpen ? 'bg-amber-400 animate-pulse' : 'bg-orange-500'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        </div>
      </div>

      {/* 2. INTERACTIVE AI MASCOT CHAT DRAWER / WINDOW (Anchored near Mascot) */}
      {isOpen && (
        <>
          {/* Backdrop for clean dismissal on both mobile and desktop */}
          <div
            className="fixed inset-0 z-[85] bg-black/20 backdrop-blur-2xs cursor-pointer"
            onClick={() => setIsOpen(false)}
          />

          <div
            className="mascot-modal-card fixed z-[90] flex flex-col bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/90 shadow-[0_24px_60px_rgba(0,0,0,0.22),inset_0_1.5px_1px_rgba(255,255,255,1)] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            style={
              isMobile
                ? {
                    left: `${mobileCardLeft}px`,
                    top: `${mobileCardTop}px`,
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                  }
                : {
                    left: `${chatLeft}px`,
                    top: `${chatTop}px`,
                    width: '380px',
                    height: '520px',
                    maxHeight: '85vh',
                  }
            }
          >
            {/* Header */}
            <div className="p-3.5 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md items-center justify-center shadow-xs border border-white/30 overflow-hidden">
                  <img
                    src={mascotSrc}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/bummi/images/mascot/mascot-1.webp';
                    }}
                    alt="Bé Bếp Bummi"
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm">Bé Bếp Bummi Trợ Lý Ảo</h3>
                    <span className="text-[9px] font-black bg-white text-orange-800 px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                      {settings.geminiApiKey ? <Sparkles className="w-2.5 h-2.5 text-purple-600" /> : null}
                      <span>{settings.geminiApiKey ? 'Gemini AI' : 'AI 24/7'}</span>
                    </span>
                  </div>
                  <p className="text-[10px] text-orange-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
                    <span>{isShowcaseMode ? 'Giới thiệu thực đơn & tư vấn món ngon' : 'Tư vấn món ngon & dịch vụ giao nhanh'}</span>
                  </p>
                </div>
              </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => testCuteVoice('Chào bạn nha! Mình là trợ lý AI của Bummi đây nè!')}
                    className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    title="Nghe thử giọng đọc AI"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/20 transition-colors"
                    title="Đóng trợ lý"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick FAQ Chips: Co giãn 2 hàng flex-wrap trên mobile, không bị khuất ngang */}
              <div className="px-2.5 py-1.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center gap-1 text-xs">
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-0.5">
                  <HelpCircle className="w-3 h-3 text-orange-600" />
                  <span>Hỏi nhanh:</span>
                </span>
                {activeFaqs.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendQuestion(chip.q, chip.a)}
                    className="py-0.5 px-2 rounded-lg bg-white hover:bg-orange-50 text-[10px] font-semibold text-slate-700 hover:text-orange-800 border border-slate-200/80 hover:border-orange-300 whitespace-nowrap shadow-2xs transition-all cursor-pointer"
                  >
                    {chip.q}
                  </button>
                ))}
              </div>

              {/* Chat Messages Body */}
              <div className="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs no-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 items-start ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'mascot' && (
                    <div className="w-7 h-7 rounded-full bg-orange-50 text-orange-800 flex items-center justify-center shrink-0 shadow-xs border border-orange-200 overflow-hidden">
                      <img src={settings.mascotImageUrl || '/bummi/images/mascot/mascot-1.webp'} alt="Bé Bếp Bummi" className="w-5 h-5 object-contain" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3 rounded-2xl leading-relaxed shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-orange-600 text-white rounded-tr-none'
                        : 'bg-slate-100/90 text-slate-800 rounded-tl-none border border-slate-200/60'
                    }`}
                  >
                    <p className="text-xs leading-relaxed">{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-between text-[9px] ${
                        msg.sender === 'user' ? 'text-orange-200' : 'text-slate-400'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {msg.sender === 'mascot' && (
                        <button
                          onClick={() => handleSpeakMessage(msg.text)}
                          className="hover:text-orange-700 flex items-center gap-0.5 ml-2 font-semibold"
                          title="Đọc bằng giọng AI"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Nghe</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isAiThinking && (
                <div className="flex gap-2 items-start justify-start animate-in fade-in duration-200">
                  <div className="w-7 h-7 rounded-full bg-orange-50 text-orange-800 flex items-center justify-center shrink-0 shadow-xs border border-orange-200 overflow-hidden">
                    <img src={settings.mascotImageUrl || '/bummi/images/mascot/mascot-1.webp'} alt="Bé Bếp Bummi" className="w-5 h-5 object-contain" />
                  </div>
                  <div className="p-2.5 px-3.5 rounded-2xl bg-white/95 text-orange-950 rounded-tl-none border border-orange-200 shadow-2xs flex items-center gap-2 text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-orange-600 animate-spin" />
                    <span className="font-medium text-[11px]">Bé Bếp Bummi đang suy nghĩ câu trả lời cho bạn nè...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuestion(inputText);
              }}
              className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Hỏi Bé Bếp Bummi về mỳ cay, lẩu mini, ship hàng..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="glass-input flex-1 text-xs py-2 px-3 rounded-xl"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-40 transition-colors shadow-sm cursor-pointer"
                title="Gửi câu hỏi"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </>
  );
};
