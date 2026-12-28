import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { ALGERIAN_WILAYAS, CartItem, STORE_INFO } from '../data/store';
import { getOrderWhatsAppUrl } from '../utils/whatsapp';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: () => void;
}

interface ConfirmedReceipt {
  orderRef: string;
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  whatsappUrl: string;
}

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderConfirmed,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilaya, setWilaya] = useState('26 - المدية');
  const [commune, setCommune] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  if (!isOpen) return null;

  const whatsappUrl = getOrderWhatsAppUrl(items, {
    fullName,
    phone,
    wilaya,
    commune,
  });

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !wilaya || !commune.trim()) {
      setError('الرجاء ملء جميع الحقول المطلوبة لتأكيد الطلب.');
      return;
    }
    setError('');
    const orderRef = `AW-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setReceipt({
      orderRef,
      fullName: fullName.trim(),
      phone: phone.trim(),
      wilaya,
      commune: commune.trim(),
      whatsappUrl,
    });
    onOrderConfirmed();
  };

  const handleCloseAll = () => {
    setReceipt(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تأكيد الطلب"
    >
      <div
        onClick={handleCloseAll}
        className="absolute inset-0 bg-black/80"
        aria-hidden="true"
      />

      <div className="animate-modal-in relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-lg bg-[#141417] border border-[#D4AF37]/30 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#141417] px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-[#F3E5AB]">
            {receipt ? 'تم تأكيد طلبك بنجاح' : 'معلومات التوصيل والطلب'}
          </h2>
          <button
            type="button"
            onClick={handleCloseAll}
            aria-label="إغلاق نافذة الطلب"
            className="w-9 h-9 rounded-md flex items-center justify-center text-zinc-400 hover:text-[#FAFAFA] hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {receipt ? (
            <div className="text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/50 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.75} />
              </div>

              <div>
                <p className="text-xs text-[#D4AF37] mb-1">
                  رقم الطلب: <span className="font-bold tabular-nums">{receipt.orderRef}</span>
                </p>
                <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">
                  شكراً لتعاملك مع {STORE_INFO.brandName}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  سيتصل بك فريقنا قريباً على الرقم{' '}
                  <span dir="ltr" className="text-zinc-200 font-semibold tabular-nums">
                    {receipt.phone}
                  </span>{' '}
                  لتأكيد السعر وتفاصيل الشحن إلى {receipt.wilaya}.
                </p>
              </div>

              <div className="rounded-md bg-[#0D0D10] border border-white/10 p-4 text-right text-xs space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-400">الاسم الكامل</span>
                  <span className="text-zinc-200 font-semibold">{receipt.fullName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-400">العنوان</span>
                  <span className="text-zinc-200">
                    {receipt.wilaya} — {receipt.commune}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/8 text-center text-[#F3E5AB] font-semibold">
                  الدفع عند الاستلام - يتم تأكيد السعر عند التواصل
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={receipt.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-gradient-btn min-h-[46px] px-4 rounded-md text-sm font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2} />
                  <span>إرسال نسخة من الطلب عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={handleCloseAll}
                  className="min-h-[44px] px-4 rounded-md border border-white/15 text-xs font-semibold text-zinc-300 hover:text-[#FAFAFA] hover:border-white/30 cursor-pointer"
                >
                  العودة إلى المتجر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-4">
              <div className="p-3.5 rounded-md bg-[#1C1810] border border-[#D4AF37]/30 text-xs text-[#F3E5AB] leading-relaxed">
                التوصيل متوفر لجميع ولايات الجزائر · الدفع عند الاستلام - يتم تأكيد السعر عند التواصل
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-zinc-200 mb-1.5"
                >
                  الاسم الكامل
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="أدخل اسمك الكامل"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/15 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-zinc-200 mb-1.5"
                >
                  رقم الهاتف
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XX XX XX XX"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/15 text-sm text-right text-[#FAFAFA] placeholder:text-zinc-500 tabular-nums focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-wilaya"
                  className="block text-xs font-semibold text-zinc-200 mb-1.5"
                >
                  الولاية
                </label>
                <select
                  id="checkout-wilaya"
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/15 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#D4AF37]"
                >
                  {ALGERIAN_WILAYAS.map((w) => (
                    <option key={w} value={w} className="bg-[#141417]">
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="checkout-commune"
                  className="block text-xs font-semibold text-zinc-200 mb-1.5"
                >
                  البلدية / العنوان
                </label>
                <input
                  id="checkout-commune"
                  type="text"
                  required
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  placeholder="مثال: عين بوسيف، الحي الغربي"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/15 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Order summary without prices */}
              <div className="rounded-md bg-[#0D0D10] border border-white/10 p-3.5 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>عدد المنتجات المطلوبة</span>
                  <span className="tabular-nums text-zinc-200 font-semibold">
                    {items.reduce((acc, i) => acc + i.quantity, 0)}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/8 text-center text-[#F3E5AB] font-semibold">
                  الدفع عند الاستلام - يتم تأكيد السعر عند التواصل
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-400 font-semibold" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="submit"
                  className="gold-gradient-btn w-full min-h-[48px] rounded-md text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
                >
                  تأكيد الطلب الآن
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] px-4 rounded-md border border-[#D4AF37]/45 bg-[#1B1B1F] text-[#F3E5AB] hover:border-[#D4AF37] transition-colors text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.85} />
                  <span>إرسال الطلب مباشرة عبر واتساب</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
