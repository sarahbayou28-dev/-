import { CartItem, Product, STORE_INFO } from '../data/store';

function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppLink(
    `السلام عليكم، أود الاستفسار عن منتجات ${STORE_INFO.brandName} والأسعار المتاحة.`,
  );
}

export function getProductWhatsAppUrl(product: Product): string {
  const lines = [
    `السلام عليكم، أرغب في الاستفسار أو طلب هذا المنتج من ${STORE_INFO.brandName}:`,
    `• المنتج: ${product.name}`,
    `• الفئة: ${product.categoryLabel}`,
    `• الوصف: ${product.description}`,
    '',
    'الرجاء تأكيد السعر وتفاصيل التوصيل.',
  ];
  return buildWhatsAppLink(lines.join('\n'));
}

export interface OrderCustomerDetails {
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
}

export function getOrderWhatsAppUrl(
  items: CartItem[],
  customer: OrderCustomerDetails,
): string {
  const itemLines = items.map((item, idx) => {
    const customPart = item.customName
      ? ` (محفور بالاسم: "${item.customName}" - ${item.engravingStyle === 'gold' ? 'ذهبي ملكي' : 'داكن فاخر'})`
      : '';
    return `${idx + 1}. ${item.name}${customPart} × ${item.quantity}`;
  });

  const lines = [
    `طلب جديد من متجر ${STORE_INFO.brandName}`,
    '──────────────────',
    `الاسم الكامل: ${customer.fullName || 'غير محدد'}`,
    `رقم الهاتف: ${customer.phone || 'غير محدد'}`,
    `الولاية: ${customer.wilaya || 'غير محددة'}`,
    `البلدية / العنوان: ${customer.commune || 'غير محدد'}`,
    '──────────────────',
    'المنتجات المطلوبة:',
    ...itemLines,
    '──────────────────',
    'الدفع عند الاستلام - يتم تأكيد السعر عند التواصل',
  ];

  return buildWhatsAppLink(lines.join('\n'));
}
