import { MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-5 z-30 flex flex-col gap-2.5">
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        title="تواصل عبر واتساب"
        className="gold-gradient-btn w-12 h-12 rounded-full flex items-center justify-center shadow-[0_10px_28px_-6px_rgba(212,175,55,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={2} />
      </a>
      <a
        href={STORE_INFO.phoneTel}
        aria-label={`اتصل بالمتجر ${STORE_INFO.phoneDisplay}`}
        title={`اتصل: ${STORE_INFO.phoneDisplay}`}
        className="w-12 h-12 rounded-full border border-[#D4AF37]/50 bg-[#141417] text-[#F3E5AB] hover:border-[#D4AF37] hover:bg-[#1E1A12] transition-colors flex items-center justify-center shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <Phone className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.9} />
      </a>
    </div>
  );
}
