import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  CartItem,
  CustomizableItem,
  EngravingStyle,
  Product,
} from './data/store';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { GiftCustomizer } from './components/GiftCustomizer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FooterSection } from './components/FooterSection';
import { FloatingContact } from './components/FloatingContact';

const CART_STORAGE_KEY = 'aw_alaa_cart_v2';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isCheckoutOpen) {
          setIsCheckoutOpen(false);
        } else if (isCartOpen) {
          setIsCartOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, isCheckoutOpen]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product) => {
      const cartKey = product.id;
      setCart((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i,
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            name: product.name,
            quantity: 1,
            image: product.image,
          },
        ];
      });
      showToast(`تمت إضافة "${product.name}" إلى الطلب`);
    },
    [showToast],
  );

  const handleAddCustomGift = useCallback(
    ({
      item,
      customName,
      engravingStyle,
    }: {
      item: CustomizableItem;
      customName: string;
      engravingStyle: EngravingStyle;
    }) => {
      const trimmedName = customName.trim();
      const cartKey = `custom-${item.id}-${engravingStyle}-${trimmedName}`;
      const productName = `${item.name} محفورة بالاسم`;

      setCart((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i,
          );
        }
        return [
          ...prev,
          {
            cartKey,
            productId: `custom-${item.id}`,
            name: productName,
            quantity: 1,
            image:
              item.id === 'comb'
                ? '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.26__2__bd72fa12.jpeg'
                : undefined,
            customName: trimmedName,
            engravingStyle,
          },
        ];
      });
      showToast(`تمت إضافة هدية مخصصة باسم "${trimmedName}" إلى الطلب`);
    },
    [showToast],
  );

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const handleOrderConfirmed = useCallback(() => {
    setCart([]);
  }, []);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div dir="rtl" className="min-h-screen bg-[#09090B] text-[#FAFAFA] flex flex-col">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <CatalogSection onAddToCart={handleAddToCart} />
        <GiftCustomizer onAddCustomGift={handleAddCustomGift} />
      </main>

      <FooterSection />
      <FloatingContact />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-xs sm:max-w-sm px-4 py-3 rounded-md bg-[#18181C] border border-[#D4AF37]/50 text-[#F3E5AB] text-xs font-semibold shadow-2xl flex items-center gap-2.5 animate-modal-in"
        >
          <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#09090B] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
          </span>
          <span className="leading-snug">{toast}</span>
        </div>
      )}
    </div>
  );
}
