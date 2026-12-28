import { useRef, useState, type MouseEvent } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { Product } from '../data/store';
import { getProductWhatsAppUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 9;
    const rotateX = (0.5 - y) * 9;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0,-3px,0)`,
    );
    setGlowPos({ x: x * 100, y: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform(
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
    );
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  const whatsappUrl = getProductWhatsAppUrl(product);

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: glowPos.active
          ? 'transform 90ms ease-out'
          : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative flex flex-col h-full rounded-lg bg-[#141417] border border-[#D4AF37]/18 hover:border-[#D4AF37]/55 overflow-hidden will-change-transform"
    >
      {/* Dynamic subtle gold rim sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-10"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${glowPos.x}% ${glowPos.y}%, rgba(212, 175, 55, 0.14), transparent 70%)`,
        }}
      />

      {/* Media container — uniform 4:5 ratio tailored for uploaded product photography */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0E0E11] border-b border-white/5">
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className={`w-full h-full object-cover ${product.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1A14] to-[#09090B] p-6 text-center">
            <span className="font-display text-2xl text-[#D4AF37] mb-1">AW</span>
            <span className="text-xs text-zinc-400">{product.name}</span>
          </div>
        )}

        {/* Measured subtle scrim for bottom readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141417]/75 to-transparent"
        />

        {/* Maximum 1 restrained promo tag when present */}
        {product.badge && (
          <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded text-[11px] font-bold bg-gradient-to-l from-[#991B1B] to-[#B45309] text-[#FFFBEB] border border-[#F3E5AB]/40">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product info body */}
      <div className="relative z-20 flex flex-col flex-1 p-5">
        <div className="text-[12px] text-[#D4AF37]/90 font-normal mb-1.5">
          {product.categoryLabel}
        </div>

        <h3 className="font-display text-xl font-bold text-[#FAFAFA] leading-snug mb-1.5">
          {product.name}
        </h3>

        <p className="text-[13px] text-zinc-400 leading-relaxed mb-5 line-clamp-2">
          {product.description}
        </p>

        {/* Bottom baseline aligned availability label + actions */}
        <div className="mt-auto pt-4 border-t border-white/8 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-zinc-400">الحالة</span>
            <span className="inline-flex items-center px-2.5 py-1 rounded border border-[#D4AF37]/45 bg-[#1D1911] text-[12px] font-bold text-[#F3E5AB]">
              {product.statusLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="gold-gradient-btn min-h-[42px] px-3 rounded-md text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span>أضف للطلب</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-3 rounded-md border border-[#D4AF37]/30 bg-[#1B1B1F] text-zinc-200 hover:text-[#F3E5AB] hover:border-[#D4AF37]/70 transition-colors text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" strokeWidth={1.85} />
              <span>اطلب عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
