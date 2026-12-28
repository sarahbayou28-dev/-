import { ArrowDownLeft, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { BrandMark } from './BrandMark';
import { HeroRingScene } from './HeroRingScene';

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] max-h-[920px] bg-[#09090B] overflow-hidden border-b border-[#D4AF37]/15 flex items-stretch"
    >
      {/* Subtle radial golden studio glow behind the 3D viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 50%, rgba(212, 175, 55, 0.14) 0%, rgba(9, 9, 11, 0) 58%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch py-8 sm:py-12 lg:py-0">
        {/* Text column (Right side in RTL) */}
        <div className="lg:col-span-6 flex flex-col justify-center items-start text-right order-2 lg:order-1 pb-4 lg:py-16">
          <div className="flex items-center gap-3 mb-5 text-xs sm:text-sm text-[#D4AF37]">
            <span>مرحباً بكم في عالم الفخامة</span>
            <span aria-hidden="true" className="w-8 h-px bg-[#D4AF37]/50" />
            <span className="text-zinc-400 font-normal">{STORE_INFO.subtext}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.2] text-balance gold-shimmer-text mb-4">
            {STORE_INFO.brandName}
          </h1>

          <p className="text-sm sm:text-base text-[#F3E5AB]/85 font-semibold mb-3">
            {STORE_INFO.slogan}
          </p>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl mb-8">
            فضة 925 طاليان
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
            ساعات
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
            بوكسات هدايا فاخرة
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
            حفر بالاسم حسب الطلب
          </p>

          <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => scrollTo('catalog')}
              className="gold-gradient-btn flex-1 sm:flex-none min-h-[46px] px-7 rounded-md text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
            >
              <span>تصفح المنتجات</span>
              <ArrowDownLeft className="w-4 h-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('customizer')}
              className="flex-1 sm:flex-none min-h-[46px] px-6 rounded-md border border-[#D4AF37]/45 bg-[#141417] text-[#F3E5AB] hover:border-[#D4AF37] hover:bg-[#1E1A12] transition-colors text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.75} />
              <span>صمّم هديتك بالاسم</span>
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 w-full max-w-lg flex items-center gap-4">
            <BrandMark size="md" />
            <div className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              <p className="text-zinc-200 font-semibold">
                التوصيل متوفر لجميع ولايات الجزائر (58 ولاية)
              </p>
              <p>الدفع عند الاستلام • تغليف هدايا فاخر مجاني</p>
            </div>
          </div>
        </div>

        {/* 3D Interactive Ring Viewport (Left side in RTL) */}
        <div className="lg:col-span-6 relative order-1 lg:order-2 h-[330px] sm:h-[430px] lg:h-full lg:min-h-[580px] flex items-center justify-center">
          <HeroRingScene />
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-md bg-[#141417]/90 border border-[#D4AF37]/25 text-[11px] sm:text-xs text-[#F3E5AB]/85 whitespace-nowrap">
            اسحب للتدوير والاستكشاف
          </div>
        </div>
      </div>
    </section>
  );
}
