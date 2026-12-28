import { useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { Check, Crown, ShoppingBag } from 'lucide-react';
import {
  CUSTOMIZABLE_ITEMS,
  CustomizableItem,
  CustomizableItemId,
  EngravingStyle,
} from '../data/store';

interface GiftCustomizerProps {
  onAddCustomGift: (payload: {
    item: CustomizableItem;
    customName: string;
    engravingStyle: EngravingStyle;
  }) => void;
}

export function GiftCustomizer({ onAddCustomGift }: GiftCustomizerProps) {
  const [selectedId, setSelectedId] = useState<CustomizableItemId>('comb');
  const [customName, setCustomName] = useState('سارة');
  const [engravingStyle, setEngravingStyle] = useState<EngravingStyle>('dark');
  const [addedFlash, setAddedFlash] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -8, gx: 50, gy: 35, active: false });

  const selectedItem =
    CUSTOMIZABLE_ITEMS.find((i) => i.id === selectedId) ?? CUSTOMIZABLE_ITEMS[0];

  const displayName = customName.trim() || 'سارة';

  const updateTiltFromPoint = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);
    setTilt({
      rx: (0.5 - y) * 20,
      ry: (x - 0.5) * 22,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) {
      updateTiltFromPoint(touch.clientX, touch.clientY);
    }
  };

  const handleLeave = () => {
    setTilt({ rx: 6, ry: -8, gx: 50, gy: 35, active: false });
  };

  const handleAdd = () => {
    onAddCustomGift({
      item: selectedItem,
      customName: displayName,
      engravingStyle,
    });
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1800);
  };

  const isGold = engravingStyle === 'gold';

  const engravingTextClass = isGold
    ? 'text-[#F3E5AB] drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]'
    : selectedId === 'comb'
      ? 'text-[#1E120A] drop-shadow-[0_1px_0_rgba(255,220,175,0.22)]'
      : 'text-[#050507] drop-shadow-[0_1px_0_rgba(255,255,255,0.16)]';

  const crownColorClass = isGold
    ? 'text-[#D4AF37]'
    : selectedId === 'comb'
      ? 'text-[#24160C]'
      : 'text-[#08080A]';

  return (
    <section
      id="customizer"
      className="py-16 sm:py-24 bg-[#0D0D10] border-b border-[#D4AF37]/15 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="text-xs sm:text-sm text-[#D4AF37] mb-2">
            حفر ليزر دقيق حسب الطلب
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAFAFA] leading-tight text-balance">
            صمّم هديتك بالاسم
          </h2>
          <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
            اختر القطعة، اكتب الاسم بالعربية أو الفرنسية، وشاهد معاينة مباشرة بتقنية الميلان ثلاثي الأبعاد قبل الإضافة للطلب.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 rounded-lg bg-[#141417] border border-[#D4AF37]/18">
            <div className="space-y-6">
              {/* Step 1: Item Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#F3E5AB] mb-3">
                  1. اختر الهدية القابلة للحفر
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {CUSTOMIZABLE_ITEMS.map((item) => {
                    const active = selectedId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`w-full text-right p-3.5 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          active
                            ? 'bg-[#1D1911] border-[#D4AF37] text-[#FAFAFA]'
                            : 'bg-[#0F0F12] border-white/10 text-zinc-300 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5 truncate">
                            {item.shortDesc}
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#F3E5AB] whitespace-nowrap shrink-0">
                          {item.statusLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Name Input */}
              <div>
                <label
                  htmlFor="custom-engraving-name"
                  className="block text-xs font-semibold text-[#F3E5AB] mb-2"
                >
                  2. اكتب الاسم (عربي أو فرنسي)
                </label>
                <input
                  id="custom-engraving-name"
                  type="text"
                  maxLength={24}
                  dir="auto"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="مثال: سارة أو Sara"
                  className="w-full h-12 px-4 rounded-md bg-[#09090B] border border-[#D4AF37]/30 text-[#FAFAFA] placeholder:text-zinc-500 text-base focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                />
                <div className="flex items-center justify-between mt-1.5 text-[11px] text-zinc-500">
                  <span>سيُحفر الاسم مع أيقونة تاج ملكي</span>
                  <span className="tabular-nums">{customName.length} / 24</span>
                </div>
              </div>

              {/* Step 3: Engraving Style */}
              <div>
                <span className="block text-xs font-semibold text-[#F3E5AB] mb-2.5">
                  3. أسلوب الحفر
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEngravingStyle('gold')}
                    className={`min-h-[46px] px-3 rounded-md border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      engravingStyle === 'gold'
                        ? 'border-[#D4AF37] bg-[#1F1A10] text-[#F3E5AB]'
                        : 'border-white/10 bg-[#0F0F12] text-zinc-300 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F3E5AB] to-[#9F7C1E] border border-[#FFF8DC]/60 shrink-0"
                    />
                    <span className="whitespace-nowrap">حفر ذهبي ملكي</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEngravingStyle('dark')}
                    className={`min-h-[46px] px-3 rounded-md border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      engravingStyle === 'dark'
                        ? 'border-[#D4AF37] bg-[#1C1C20] text-[#FAFAFA]'
                        : 'border-white/10 bg-[#0F0F12] text-zinc-300 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full bg-[#1C1410] border border-zinc-500 shrink-0"
                    />
                    <span className="whitespace-nowrap">حفر داكن فاخر</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Summary & Add button */}
            <div className="pt-5 border-t border-white/10">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs text-zinc-400">
                  {selectedItem.materialNote}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded border border-[#D4AF37]/45 bg-[#1D1911] text-[11px] font-bold text-[#F3E5AB] whitespace-nowrap shrink-0">
                  استفسر عن السعر
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="gold-gradient-btn w-full min-h-[48px] px-5 rounded-md text-sm font-bold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                {addedFlash ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.4} />
                    <span>تمت الإضافة للطلب باسم &quot;{displayName}&quot;</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                    <span>أضف للطلب</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Live 3D Tilt Preview Stage */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleLeave}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleLeave}
            className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] rounded-lg border border-[#D4AF37]/20 bg-[#09090B] flex flex-col items-center justify-center p-6 sm:p-10 overflow-hidden select-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.14) 0%, rgba(9, 9, 11, 0) 62%)',
            }}
          >
            <div className="absolute top-4 right-5 text-xs text-zinc-400">
              معاينة حية · {selectedItem.name}
            </div>
            <div className="absolute top-4 left-5 text-xs text-[#D4AF37]/80">
              {isGold ? 'ذهبي ملكي' : 'داكن فاخر'}
            </div>

            {/* 3D Tilting Object */}
            <div
              className="relative w-full max-w-[460px] flex items-center justify-center"
              style={{
                transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transition: tilt.active
                  ? 'transform 80ms ease-out'
                  : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                transformStyle: 'preserve-3d',
              }}
            >
              {selectedId === 'comb' && (
                <div className="relative w-full max-w-[460px] flex flex-col gap-4">
                  {/* Live Engraving Template matching the attached bamboo paddle brush */}
                  <div className="relative w-full pt-2">
                    <div className="relative flex items-center justify-center drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]">
                      {/* Contoured Wooden Paddle Brush SVG & Live Name */}
                      <div className="relative w-full">
                        <svg
                          viewBox="0 0 560 215"
                          className="w-full h-auto block"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="bamboo-wood" x1="0" y1="0" x2="1" y2="0.4">
                              <stop offset="0%" stopColor="#B88E5B" />
                              <stop offset="30%" stopColor="#D7B17D" />
                              <stop offset="65%" stopColor="#C69D68" />
                              <stop offset="100%" stopColor="#A97F4B" />
                            </linearGradient>
                            <linearGradient id="bamboo-bevel" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#E6C99C" stopOpacity="0.65" />
                              <stop offset="50%" stopColor="#B88E5B" stopOpacity="0.08" />
                              <stop offset="100%" stopColor="#6D4B25" stopOpacity="0.6" />
                            </linearGradient>
                            <pattern id="wood-grain" width="120" height="18" patternUnits="userSpaceOnUse">
                              <path
                                d="M0 4 Q35 1, 70 5 T120 3"
                                fill="none"
                                stroke="#8C6233"
                                strokeOpacity="0.22"
                                strokeWidth="1"
                              />
                              <path
                                d="M0 12 Q40 15, 80 11 T120 13"
                                fill="none"
                                stroke="#6F4A23"
                                strokeOpacity="0.16"
                                strokeWidth="0.9"
                              />
                            </pattern>
                          </defs>

                          {/* Subtle bristle edge peeking beneath the paddle */}
                          <g fill="#E8DCC6" opacity="0.88">
                            {Array.from({ length: 14 }).map((_, i) => (
                              <rect
                                key={i}
                                x={56 + i * 19}
                                y={178}
                                width={4}
                                height={14}
                                rx={2}
                              />
                            ))}
                          </g>

                          {/* Brush body matching attached paddle silhouette */}
                          <path
                            d="M 52 28 C 28 32, 18 62, 18 104 C 18 148, 30 176, 56 181 L 266 181 C 312 181, 342 135, 405 129 L 510 129 C 534 129, 548 119, 548 104 C 548 89, 534 79, 510 79 L 405 79 C 342 73, 312 27, 266 27 Z"
                            fill="url(#bamboo-wood)"
                            stroke="#7C562C"
                            strokeWidth="2"
                          />
                          <path
                            d="M 52 28 C 28 32, 18 62, 18 104 C 18 148, 30 176, 56 181 L 266 181 C 312 181, 342 135, 405 129 L 510 129 C 534 129, 548 119, 548 104 C 548 89, 534 79, 510 79 L 405 79 C 342 73, 312 27, 266 27 Z"
                            fill="url(#wood-grain)"
                          />
                          <path
                            d="M 52 28 C 28 32, 18 62, 18 104 C 18 148, 30 176, 56 181 L 266 181 C 312 181, 342 135, 405 129 L 510 129 C 534 129, 548 119, 548 104 C 548 89, 534 79, 510 79 L 405 79 C 342 73, 312 27, 266 27 Z"
                            fill="url(#bamboo-bevel)"
                          />

                          {/* Hanging hole at handle end */}
                          <circle
                            cx="516"
                            cy="104"
                            r="10"
                            fill="#12100E"
                            stroke="#8A6132"
                            strokeWidth="1.8"
                          />

                          {/* Delicate floral branch & butterfly motif matching the attached photo */}
                          <g
                            stroke={isGold ? '#D4AF37' : '#24140A'}
                            fill={isGold ? '#D4AF37' : '#24140A'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity="0.92"
                          >
                            {/* Left floral vine */}
                            <path
                              d="M 60 162 Q 42 118, 56 66"
                              fill="none"
                              strokeWidth="2.1"
                            />
                            <path
                              d="M 50 132 Q 35 122, 42 108"
                              fill="none"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M 51 98 Q 66 90, 62 78"
                              fill="none"
                              strokeWidth="1.5"
                            />
                            <circle cx="42" cy="108" r="4.5" />
                            <circle cx="56" cy="64" r="5" />
                            <circle cx="62" cy="78" r="3.4" />
                            <circle cx="42" cy="138" r="3.2" />
                            <circle cx="64" cy="150" r="3" />

                            {/* Top-right delicate butterfly */}
                            <g transform="translate(262, 54) rotate(-18) scale(0.95)">
                              <path
                                d="M0 0 C -14 -16, -24 -4, -10 8 C -20 14, -12 22, 0 8 C 12 22, 20 14, 10 8 C 24 -4, 14 -16, 0 0 Z"
                                fill="none"
                                strokeWidth="2.2"
                              />
                              <path d="M0 -4 L0 10" strokeWidth="1.8" />
                            </g>

                            {/* Tiny accent butterfly */}
                            <g transform="translate(96, 62) rotate(14) scale(0.55)">
                              <path d="M0 0 C -12 -14, -20 -2, -8 8 C -16 12, -10 20, 0 8 C 10 20, 16 12, 8 8 C 20 -2, 12 -14, 0 0 Z" />
                            </g>
                          </g>
                        </svg>

                        {/* Dynamic specular gold sheen reacting to 3D tilt */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,244,214,0.2), transparent 65%)`,
                          }}
                        />

                        {/* Live Custom Name Centered on Paddle Surface */}
                        <div className="pointer-events-none absolute inset-y-0 left-[12%] right-[39%] flex flex-col items-center justify-center text-center">
                          <Crown
                            className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 transition-colors ${
                              isGold
                                ? 'text-[#F3E5AB] drop-shadow-[0_1px_2px_rgba(38,22,8,0.9)]'
                                : 'text-[#1E1108]'
                            }`}
                            strokeWidth={1.85}
                          />
                          <p
                            dir="auto"
                            className={`font-display text-4xl sm:text-5xl font-bold leading-none break-words max-w-full transition-colors ${
                              isGold
                                ? 'text-[#FFF1B8] drop-shadow-[0_1.5px_2px_rgba(36,20,6,0.95)]'
                                : 'text-[#1B0F07] drop-shadow-[0_1px_0_rgba(255,232,195,0.25)]'
                            }`}
                          >
                            {displayName}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Attached real photo reference card */}
                  <div className="relative rounded-lg border border-[#D4AF37]/30 bg-[#141417] p-2.5 flex items-center gap-3.5 shadow-xl">
                    <div className="w-24 sm:w-28 aspect-[4/3] rounded-md overflow-hidden shrink-0 border border-white/10 bg-[#0E0E11]">
                      <img
                        src="/assets/aistudio/WhatsApp_Image_2026-12-28_at_18.29.16_f22baabe.jpeg"
                        alt="نموذج حقيقي لمشط خشبي محفور بالاسم"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="text-right min-w-0">
                      <p className="text-xs font-bold text-[#F3E5AB] mb-0.5">
                        النموذج الحقيقي للحفر على المشط
                      </p>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        خشب طبيعي ناعم بأسنان مريحة للشعر، مع حفر ليزر دقيق بالاسم والزخرفة كما في الصورة المرفقة.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedId === 'wallet' && (
                <div
                  className="relative w-full aspect-[16/10] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center border border-[#D4AF37]/30 shadow-[0_32px_60px_-18px_rgba(0,0,0,0.95)] overflow-hidden"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, #2D2C2F 0%, #19191C 55%, #0D0D0F 100%)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
                      backgroundSize: '6px 6px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-[#D4AF37]/40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(300px circle at ${tilt.gx}% ${tilt.gy}%, rgba(243,229,171,0.16), transparent 65%)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-4 right-7 w-px bg-black/60 shadow-[1px_0_0_rgba(255,255,255,0.06)]"
                  />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <Crown
                      className={`w-8 h-8 mb-2.5 transition-colors ${crownColorClass}`}
                      strokeWidth={1.6}
                    />
                    <p
                      dir="auto"
                      className={`font-display text-4xl sm:text-5xl font-bold leading-tight break-words max-w-[90%] transition-colors ${engravingTextClass}`}
                    >
                      {displayName}
                    </p>
                    <span className="mt-3 text-[11px] tracking-widest text-[#D4AF37]/70 uppercase">
                      Accessoires Alaa
                    </span>
                  </div>
                </div>
              )}

              {selectedId === 'giftbox' && (
                <div
                  className="relative w-full aspect-[4/3] rounded-lg p-7 sm:p-10 flex flex-col items-center justify-center border-2 border-[#D4AF37]/50 shadow-[0_36px_70px_-16px_rgba(0,0,0,0.95)] overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(145deg, #1E1D21 0%, #111114 55%, #09090B 100%)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-7 h-5 opacity-75"
                    style={{
                      background:
                        'linear-gradient(90deg, #9F7C1E 0%, #F3E5AB 35%, #D4AF37 52%, #8F6D17 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded border border-[#D4AF37]/35"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 rounded border border-[#D4AF37]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, rgba(243,229,171,0.18), transparent 65%)`,
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center text-center -mt-4">
                    <Crown
                      className={`w-9 h-9 mb-2.5 transition-colors ${crownColorClass}`}
                      strokeWidth={1.6}
                    />
                    <p
                      dir="auto"
                      className={`font-display text-4xl sm:text-5xl font-bold leading-tight break-words max-w-[90%] transition-colors ${engravingTextClass}`}
                    >
                      {displayName}
                    </p>
                    <p className="mt-2 text-xs text-zinc-400">
                      إهداء خاص من اكسيسوارات ألاء عند وائل
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 text-xs text-zinc-500">
              حرّك المؤشر أو اسحب بإصبعك لمعاينة بريق الحفر من زوايا مختلفة
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
