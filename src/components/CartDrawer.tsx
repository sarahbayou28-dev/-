import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../data/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سلة الطلبات"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 transition-opacity"
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside className="animate-drawer-rtl relative z-10 w-full max-w-md h-full bg-[#111114] border-r border-[#D4AF37]/25 flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.75} />
            <h2 className="font-display text-2xl font-bold text-[#FAFAFA]">
              سلة الطلبات
            </h2>
            <span className="text-xs text-zinc-400 tabular-nums">
              ({totalCount})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="w-10 h-10 rounded-md flex items-center justify-center text-zinc-400 hover:text-[#FAFAFA] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full border border-[#D4AF37]/25 bg-[#19191D] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#D4AF37]/70" strokeWidth={1.5} />
              </div>
              <p className="font-display text-xl text-[#FAFAFA] mb-1.5">
                سلتك فارغة حالياً
              </p>
              <p className="text-xs text-zinc-400 max-w-xs leading-relaxed mb-6">
                تصفح تشكيلتنا من الفضة الإيطالية وبوكسات الهدايا أو صمّم هدية محفورة بالاسم.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-md border border-[#D4AF37]/40 text-xs font-semibold text-[#F3E5AB] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                متابعة التصفح
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3.5 p-3 rounded-lg bg-[#18181C] border border-white/8"
              >
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-md overflow-hidden shrink-0 bg-[#0D0D10] border border-white/8 flex items-center justify-center">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-xl font-bold text-[#D4AF37]">
                      AW
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#FAFAFA] leading-snug line-clamp-1">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`حذف ${item.name}`}
                        className="text-zinc-500 hover:text-red-400 p-1 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.customName && (
                      <p className="text-[11px] text-[#F3E5AB]/90 mt-1">
                        الاسم المحفور:{' '}
                        <span className="font-bold" dir="auto">
                          &quot;{item.customName}&quot;
                        </span>{' '}
                        · {item.engravingStyle === 'gold' ? 'ذهبي ملكي' : 'داكن فاخر'}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-3">
                    <div className="inline-flex items-center rounded-md border border-white/12 bg-[#0F0F12]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, -1)}
                        aria-label="تقليل الكمية"
                        className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-[#F3E5AB] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[26px] text-center text-xs font-bold tabular-nums text-[#FAFAFA]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, 1)}
                        aria-label="زيادة الكمية"
                        className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-[#F3E5AB] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-[11px] font-bold text-[#F3E5AB]">
                      متوفر حالياً
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Payment Note & Checkout CTA */}
        {items.length > 0 && (
          <div className="px-5 py-5 border-t border-white/10 bg-[#0D0D10] space-y-4">
            <div className="rounded-md bg-[#1C1810] border border-[#D4AF37]/30 px-3.5 py-3 text-xs text-[#F3E5AB] leading-relaxed text-center font-semibold">
              الدفع عند الاستلام - يتم تأكيد السعر عند التواصل
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="gold-gradient-btn w-full min-h-[48px] rounded-md text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
            >
              إتمام الطلب
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
