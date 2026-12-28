import {
  Clock,
  ExternalLink,
  Gem,
  Gift,
  MapPin,
  Phone,
  Truck,
  Wallet,
} from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { BrandMark } from './BrandMark';

const TRUST_BADGES = [
  {
    icon: Gem,
    title: 'فضة أصلية 925',
    subtitle: 'قطع إيطالية مختارة بعناية وبلمسة فخمة',
  },
  {
    icon: Gift,
    title: 'تغليف هدايا فاخر',
    subtitle: 'علب مخملية وتنسيق جاهز للإهداء',
  },
  {
    icon: Truck,
    title: 'توصيل سريع لجميع الولايات',
    subtitle: 'شحن آمن إلى 58 ولاية جزائرية',
  },
  {
    icon: Wallet,
    title: 'الدفع عند الاستلام',
    subtitle: 'عاين طلبك وادفع بكل أمان عند الوصول',
  },
];

export function FooterSection() {
  return (
    <footer id="store-info" className="bg-[#09090B] scroll-mt-16">
      {/* Trust Strip */}
      <div className="border-b border-[#D4AF37]/15 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_BADGES.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 p-4 rounded-lg border border-white/6 bg-[#141417]/70"
              >
                <div className="w-10 h-10 rounded-md border border-[#D4AF37]/30 bg-[#1B1710] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.65} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#FAFAFA] mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Location & Brand Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-3.5 mb-4">
              <BrandMark size="lg" />
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F3E5AB]">
                  {STORE_INFO.brandName}
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {STORE_INFO.subtext}
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed max-w-md">
              {STORE_INFO.slogan} — وجهتك المميزة لاقتناء الفضة الإيطالية 925،
              الساعات، بوكسات الهدايا الرجالية والنسائية، وخدمة الحفر بالاسم حسب
              الطلب.
            </p>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
              عنوان المحل وأوقات العمل
            </h3>
            <div className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                strokeWidth={1.75}
              />
              <span>{STORE_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.75} />
              <span>أوقات العمل: {STORE_INFO.hours}.</span>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
              تواصل معنا
            </h3>
            <a
              href={STORE_INFO.phoneTel}
              className="flex items-center gap-3 text-sm font-semibold text-[#F3E5AB] hover:text-[#FFF8DC] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" strokeWidth={1.75} />
              <span dir="ltr" className="tabular-nums">
                {STORE_INFO.phoneDisplay}
              </span>
            </a>

            <a
              href={STORE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D4AF37]/35 bg-[#141417] text-xs font-semibold text-zinc-200 hover:text-[#F3E5AB] hover:border-[#D4AF37] transition-colors"
            >
              <span>صفحة المتجر على فيسبوك</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.brandName} ({STORE_INFO.subtext}). جميع الحقوق محفوظة.
          </p>
          <p>عين بوسيف، المدية — الجزائر</p>
        </div>
      </div>
    </footer>
  );
}
