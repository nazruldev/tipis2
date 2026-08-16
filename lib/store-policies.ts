export const STORE_POLICIES = [
  {
    id: 'resi',
    title: 'Konfirmasi dan Resi Pengiriman',
    items: [
      'Konfirmasi pengiriman nomor resi ekspedisi dapat diberikan paling cepat H+1 setelah pesanan dijemput.',
      'Hubungi WhatsApp admin cabang yang dipesan untuk mendapatkan nomor resi yang bisa dilacak melalui website ekspedisi tersebut maupun website pelacakan pengiriman lainnya.',
    ],
  },
  {
    id: 'rusak',
    title: 'Paket Bocor dan Rusak',
    items: [
      'Paket yang dikirimkan melalui ekspedisi oleh TIPIS2 terjamin dengan bubble tebal dan aman untuk perjalanan. Tidak menerima retur / pengembalian paket.',
      'Untuk paket ekspedisi yang bocor atau mengalami kerusakan dalam pengiriman, harap sertakan video pada saat membuka paket mulai dari keadaan paket tertutup. Kami akan bantu claim ke ekspedisi.',
      'Mohon kirimkan video dan fotonya ke WhatsApp admin kami.',
    ],
  },
  {
    id: 'tukar',
    title: 'Penukaran Barang',
    items: [
      'Jika terjadi kesalahan pemilihan minuman pada pesanan yang sudah dibayar oleh pembeli, maka minuman tidak bisa ditukar dalam kondisi apa pun.',
      'Barang harus dicek dengan video unboxing tanpa terputus.',
      'Pesanan pick-up dapat langsung dicek saat pengambilan. Jika sudah dibawa oleh pembeli, maka tidak bisa ditukar dalam kondisi apa pun.',
    ],
  },
  {
    id: 'tidak-diambil',
    title: 'Barang Tidak Diambil',
    items: [
      'Harap segera menjemput minuman pesanan Anda.',
      'Pesanan yang tidak diambil / pick-up dalam 24 jam akan tercancel (jika belum membayar). Silakan melakukan pemesanan kembali.',
      'Barang yang tidak diambil / pick-up (jika sudah dibayar) dalam 2 minggu setelah pemesanan, maka bukan tanggung jawab pihak TIPIS2.',
    ],
  },
] as const;
