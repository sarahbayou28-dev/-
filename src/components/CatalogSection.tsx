import { useMemo, useState } from 'react';
import { CATEGORIES, CategoryId, PRODUCTS, Product } from '../data/store';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  onAddToCart: (product: Product) => void;
}

export function CatalogSection({ onAddToCart }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="catalog"
      className="py-16 sm:py-24 bg-[#09090B] border-b border-[#D4AF37]/12 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <div className="text-xs sm:text-sm text-[#D4AF37] mb-2">
              مختاراتنا الحصرية
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAFAFA] leading-tight text-balance">
              تشكيلة المتجر الفاخرة
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              قطع منتقاة بعناية من الفضة الإيطالية 925، بوكسات الهدايا المتكاملة، والهدايا المحفورة بالاسم.
            </p>
          </div>

          <div className="text-xs text-zinc-400 tabular-nums shrink-0">
            عرض {filteredProducts.length} من أصل {PRODUCTS.length} منتج
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="تصفية المنتجات حسب الفئة"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 no-scrollbar"
        >
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-lg bg-[#141417] border border-white/8 min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] px-4 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#09090B]'
                      : 'text-zinc-300 hover:text-[#F3E5AB] hover:bg-white/5'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-lg border border-white/10 bg-[#141417]">
            <p className="text-zinc-300 text-sm">
              لا توجد منتجات في هذه الفئة حالياً.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
