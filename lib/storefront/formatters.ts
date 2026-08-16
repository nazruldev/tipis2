import { CartItem } from '@/lib/storefront-types';

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getAbvColor = (abv: number) => {
  if (abv === 0) return 'bg-white/5 text-white/60 border-white/10';
  if (abv <= 6) return 'bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/20';
  if (abv <= 16) return 'bg-[#C5A059]/15 text-[#C5A059] border-[#C5A059]/30';
  if (abv <= 30) return 'bg-[#C5A059]/20 text-[#C5A059] border-[#C5A059]/40';
  return 'bg-[#C5A059]/25 text-[#C5A059] border-[#C5A059]/50';
};

export const getCategoryBadge = (category: string) => {
  return 'bg-white/5 text-white/70 border-white/10';
};

export const generateWhatsAppLink = (
  items: CartItem[],
  customerInfo?: { name?: string; phone?: string; address?: string; notes?: string; paymentMethod?: string }
): string => {
  const phoneNumber = '6281234567890'; // Store official contact
  let text = `*Halo Admin The Cellar!* 🍷🍸\nSaya ingin memesan minuman dari katalog web:\n\n`;

  let subtotal = 0;
  items.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity;
    subtotal += itemTotal;

    text += `*${index + 1}. ${item.product.name}*\n`;
    text += `   • Qty: ${item.quantity} botol (@${formatRupiah(item.product.price)})\n`;
    text += `   • Kadar Alkohol: ${item.product.abv}% ABV | Vol: ${item.product.volume}\n`;
    if (item.notes) {
      text += `   • Catatan: "${item.notes}"\n`;
    }
    text += `   • Subtotal: ${formatRupiah(itemTotal)}\n\n`;
  });

  text += `--------------------------------\n`;
  text += `*TOTAL PESANAN: ${formatRupiah(subtotal)}*\n\n`;

  if (customerInfo?.name) {
    text += `*Data Pengiriman:*\n`;
    text += `• Nama Pemesan: ${customerInfo.name}\n`;
    if (customerInfo.phone) text += `• No. Telepon/WA: ${customerInfo.phone}\n`;
    if (customerInfo.address) text += `• Alamat Pengiriman: ${customerInfo.address}\n`;
    if (customerInfo.paymentMethod) text += `• Metode Pembayaran: ${customerInfo.paymentMethod}\n`;
    if (customerInfo.notes) text += `• Catatan Pengiriman: ${customerInfo.notes}\n`;
    text += `\n`;
  }

  text += `_Saya mengonfirmasi bahwa saya berusia 21 tahun ke atas. Mohon info ketersediaan stok & nomor rekening/QRIS untuk pembayaran. Terima kasih!_`;

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
};
