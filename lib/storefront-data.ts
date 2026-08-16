import type { Testimonial } from '@/lib/storefront-types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Reza Pramudya',
    city: 'Jakarta Selatan (Senopati)',
    rating: 5,
    date: '2 hari lalu',
    comment:
      'Pesan Grey Goose & Chaser buat gathering dadakan, 40 menit sampai via kurir instan dalam kondisi botol dingin dan bubble wrap super tebal. Kualitas 100% original & tersegel rapi!',
    productName: 'Grey Goose Original Vodka',
    verified: true,
  },
  {
    id: 't-2',
    name: 'Jonathan Kevin',
    city: 'Bali (Seminyak)',
    rating: 5,
    date: '3 hari lalu',
    comment:
      'Macallan 12 Double Cask mendarat aman di villa! Pelayanan admin WhatsApp sangat ramah dan responsif. Bakal jadi langganan tetap tiap ada party.',
    productName: 'The Macallan 12 Years Old',
    verified: true,
  },
  {
    id: 't-3',
    name: 'Devi Anggraeni',
    city: 'Surabaya (Graha Famili)',
    rating: 5,
    date: '5 hari lalu',
    comment:
      'Moët & Chandon untuk kado anniversary suami. Pengemasan sangat mewah dengan pita dan kartu ucapan. Terima kasih TIPIS2!',
    productName: 'Moët & Chandon Brut Impérial',
    verified: true,
  },
  {
    id: 't-4',
    name: 'Bimo Wicaksono',
    city: 'Bandung (Dago)',
    rating: 5,
    date: '1 minggu lalu',
    comment: 'Beli Corona 6-pack & Hendrick’s Gin. Harganya sangat kompetitif, barang autentik tersegel resmi. Top notch!',
    productName: "Hendrick's Gin & Corona Extra",
    verified: true,
  },
  {
    id: 't-5',
    name: 'Clara Michelle',
    city: 'Jakarta Utara (PIK)',
    rating: 5,
    date: '1 minggu lalu',
    comment:
      'Soju Jinro Muscat dan Chamisul nya sampai cepat sekali, pas banget buat dinner BBQ bareng teman-teman di rumah. Recommended seller!',
    productName: 'Jinro Green Grape Soju',
    verified: true,
  },
];

export const STOREFRONT_CATEGORIES = [
  'Semua',
  'Vodka',
  'Whiskey',
  'Beer',
  'Wine',
  'Gin',
  'Tequila',
  'Rum',
  'Soju',
  'Cognac',
  'Liqueur',
];
