export type CategoryId =
  | 'all'
  | 'silver'
  | 'giftboxes'
  | 'engraved'
  | 'care'
  | 'decor';

export interface Category {
  id: CategoryId;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  statusLabel: 'متوفر حالياً' | 'استفسر عن السعر';
  image: string;
  objectPosition?: string;
  badge?: string;
}

export type CustomizableItemId = 'comb' | 'wallet' | 'giftbox';
export type EngravingStyle = 'gold' | 'dark';

export interface CustomizableItem {
  id: CustomizableItemId;
  name: string;
  shortDesc: string;
  materialNote: string;
  statusLabel: 'متوفر حالياً' | 'استفسر عن السعر';
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  quantity: number;
  image?: string;
  customName?: string;
  engravingStyle?: EngravingStyle;
}

export const STORE_INFO = {
  brandName: 'اكسيسوارات ألاء عند وائل',
  monogram: 'AW',
  subtext: 'Accessoires Alaa',
  slogan: 'أناقة .. فخامة .. لكل الأذواق',
  phoneDisplay: '0554 71 76 16',
  phoneTel: 'tel:0554717616',
  whatsappNumber: '213554717616',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100085093133529',
  address:
    'بلدية عين بوسيف، الحي الغربي، المدية (مقابل يخلف لبيع الأحذية، قرب محطة البنزين الجديدة).',
  hours: 'مفتوح يومياً',
};

export const CATEGORIES: Category[] = [
  { id: 'all', label: 'الكل' },
  { id: 'silver', label: 'فضة 925' },
  { id: 'giftboxes', label: 'بوكسات هدايا' },
  { id: 'engraved', label: 'هدايا بالاسم' },
  { id: 'care', label: 'عناية' },
  { id: 'decor', label: 'ديكور' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'silver-infinity-parure',
    name: 'بارير فضة 925 وعد اللانهاية',
    category: 'silver',
    categoryLabel: 'فضة 925',
    description: 'سلسلة، أقراط، وخاتم بتصميم اللانهاية في علبة فاخرة',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.25__3__56d40027.jpeg',
    objectPosition: 'object-[center_42%]',
  },
  {
    id: 'silver-italian-leaves',
    name: 'بارير فضة ردي طاليان 925',
    category: 'silver',
    categoryLabel: 'فضة 925',
    description: 'طقم أوراق شجر راقي مع علبة إهداء أنيقة بلون لافندر',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.26_1782a551.jpeg',
    objectPosition: 'object-[center_44%]',
  },
  {
    id: 'silver-blue-butterfly',
    name: 'سلسلة فضة 925 فراشة كريستال زرقاء',
    category: 'silver',
    categoryLabel: 'فضة 925',
    description: 'قلادة فضية رقيقة بقلب فراشة زرقاء لامعة لإطلالة ساحرة',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.25_6a8bc44f.jpeg',
    objectPosition: 'object-[center_55%]',
  },
  {
    id: 'engagement-ring-double',
    name: 'خاتم خطوبة دوبلي فضة 925',
    category: 'silver',
    categoryLabel: 'فضة 925',
    description: 'خاتم فضة أنيق بفصوص لامعة مع علبة مضيئة فاخرة',
    statusLabel: 'استفسر عن السعر',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.26__1__f625aa62.jpeg',
    objectPosition: 'object-[center_48%]',
  },
  {
    id: 'gold-chain-gift-parure',
    name: 'طقم اكسيسوارات ذهبي كامل',
    category: 'giftboxes',
    categoryLabel: 'بوكسات هدايا',
    description: 'سلسلة، سوار، أقراط، وخاتم في علبة إهداء أنيقة بشريط كريمي',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.25__1__f03ca7a5.jpeg',
    objectPosition: 'object-[center_45%]',
  },
  {
    id: 'silver-name-necklace',
    name: 'سلسلة فضة 925 بالاسم حسب الطلب',
    category: 'engraved',
    categoryLabel: 'هدايا بالاسم',
    description: 'قلادة فضة بتصميم الاسم مع تاج ونبض قلب في علبة فاخرة',
    statusLabel: 'استفسر عن السعر',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.24_2f05c8bd.jpeg',
    objectPosition: 'object-[center_40%]',
  },
  {
    id: 'engraved-wooden-comb',
    name: 'مشطة خشبية محفورة بالاسم',
    category: 'engraved',
    categoryLabel: 'هدايا بالاسم',
    description: 'حفر ليزر دقيق بالاسم والتاج مع تغليف فاخر خاص بالمتجر',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.26__2__bd72fa12.jpeg',
    objectPosition: 'object-center',
  },
  {
    id: 'she-care-bag-promo',
    name: 'حقيبة العناية النسائية She',
    category: 'care',
    categoryLabel: 'عناية',
    description: 'مجموعة عناية نسائية متكاملة في حقيبة وردية أنيقة',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.25__2__92a94613.jpeg',
    objectPosition: 'object-center',
    badge: 'عرض خاص',
  },
  {
    id: 'romantic-snow-globe',
    name: 'كرة ثلجية رومانسية للديكور',
    category: 'decor',
    categoryLabel: 'ديكور',
    description: 'مجسم قلعة زرقاء مع تفاصيل ذهبية وثلوج متناثرة للمناسبات',
    statusLabel: 'متوفر حالياً',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_17.09.27_9898caba.jpeg',
    objectPosition: 'object-[center_62%]',
  },
];

export const CUSTOMIZABLE_ITEMS: CustomizableItem[] = [
  {
    id: 'comb',
    name: 'مشطة خشبية',
    shortDesc: 'خشب طبيعي مصقول مع حفر ليزر دقيق',
    materialNote: 'تأتي مع كيس المتجر وتغليف أنيق',
    statusLabel: 'متوفر حالياً',
  },
  {
    id: 'wallet',
    name: 'محفظة جلدية',
    shortDesc: 'جلد فاخر مقاوم للخدش مع بصمة الاسم والتاج',
    materialNote: 'جيوب متعددة للبطاقات والأوراق النقدية',
    statusLabel: 'استفسر عن السعر',
  },
  {
    id: 'giftbox',
    name: 'بوكس هدية',
    shortDesc: 'صندوق إهداء أسود ملكي محفور بالاسم على الغطاء',
    materialNote: 'يشمل تنسيق داخلي مخملي وتغليف هدايا متكامل',
    statusLabel: 'استفسر عن السعر',
  },
];

export const ALGERIAN_WILAYAS: string[] = [
  '01 - أدرار',
  '02 - الشلف',
  '03 - الأغواط',
  '04 - أم البواقي',
  '05 - باتنة',
  '06 - بجاية',
  '07 - بسكرة',
  '08 - بشار',
  '09 - البليدة',
  '10 - البويرة',
  '11 - تمنراست',
  '12 - تبسة',
  '13 - تلمسان',
  '14 - تيارت',
  '15 - تيزي وزو',
  '16 - الجزائر',
  '17 - الجلفة',
  '18 - جيجل',
  '19 - سطيف',
  '20 - سعيدة',
  '21 - سكيكدة',
  '22 - سيدي بلعباس',
  '23 - عنابة',
  '24 - قالمة',
  '25 - قسنطينة',
  '26 - المدية',
  '27 - مستغانم',
  '28 - المسيلة',
  '29 - معسكر',
  '30 - ورقلة',
  '31 - وهران',
  '32 - البيض',
  '33 - إليزي',
  '34 - برج بوعريريج',
  '35 - بومرداس',
  '36 - الطارف',
  '37 - تندوف',
  '38 - تسمسيلت',
  '39 - الوادي',
  '40 - خنشلة',
  '41 - سوق أهراس',
  '42 - تيبازة',
  '43 - ميلة',
  '44 - عين الدفلى',
  '45 - النعامة',
  '46 - عين تموشنت',
  '47 - غرداية',
  '48 - غليزان',
  '49 - تيميمون',
  '50 - برج باجي مختار',
  '51 - أولاد جلال',
  '52 - بني عباس',
  '53 - عين صالح',
  '54 - عين قزام',
  '55 - تقرت',
  '56 - جانت',
  '57 - المغير',
  '58 - المنيعة',
];
