import { ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#09090B]/95 border-b border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
        >
          <BrandMark size="sm" />
          <span className="font-display text-lg sm:text-xl font-bold text-[#F3E5AB] whitespace-nowrap shrink-0">
            {STORE_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-zinc-300"
        >
          <a
            href="#hero"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0"
          >
            الرئيسية
          </a>
          <a
            href="#catalog"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0"
          >
            المتجر
          </a>
          <a
            href="#customizer"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0"
          >
            صمّم هديتك
          </a>
          <a
            href="#store-info"
            className="hover:text-[#F3E5AB] transition-colors whitespace-nowrap shrink-0"
          >
            معلومات المحل
          </a>
        </nav>

        {/* Zone 3: Primary action — Shopping Bag */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label="فتح سلة التسوق"
          className="relative flex items-center gap-2 px-3.5 sm:px-4 h-10 rounded-md border border-[#D4AF37]/35 bg-[#141417] text-[#F3E5AB] hover:border-[#D4AF37] hover:bg-[#1C1A14] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <ShoppingBag className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.75} />
          <span className="text-xs sm:text-sm font-semibold">السلة</span>
          <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded text-xs font-bold bg-[#D4AF37] text-[#09090B] tabular-nums">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
