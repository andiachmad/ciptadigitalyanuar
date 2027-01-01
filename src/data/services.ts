// Isi halaman layanan yang ditargetkan ke kata kunci pencarian.
import { site } from './site';

export interface ServicePage {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  offersTitle: string;
  offers: { title: string; text: string }[];
  prepareTitle: string;
  prepare: string[];
  cta: { label: string; message: string };
  link?: { label: string; href: string };
  faqs: { q: string; a: string }[];
}

export const procurementPage: ServicePage = {
  path: '/pengadaan-furnitur-kantor-banjarmasin/',
  title: 'Pengadaan Furnitur Kantor Banjarmasin | Cipta Digital Yanuar',
  description:
    'Pengadaan meja, kursi, dan perlengkapan rumah tangga kantor di Banjarmasin untuk instansi pemerintah dan usaha swasta. Tersedia lewat katalog INAPROC.',
  heading: 'Pengadaan Furnitur Kantor di Banjarmasin',
  intro:
    'Kami membelikan meja, kursi, dan perlengkapan kantor sesuai spesifikasi yang Anda tentukan, untuk instansi pemerintah maupun usaha swasta.',
  offersTitle: 'Barang yang bisa dipesan',
  offers: [
    { title: 'Meja kantor', text: 'Sebutkan ukuran, bahan, dan jumlahnya. Kami carikan yang sesuai.' },
    { title: 'Kursi kantor', text: 'Dari kebutuhan satu ruangan sampai beberapa ruangan sekaligus.' },
    { title: 'Perlengkapan rumah tangga kantor', text: 'Kebutuhan pendukung ruang kerja dalam satu pesanan yang sama.' },
  ],
  prepareTitle: 'Yang sebaiknya Anda siapkan',
  prepare: [
    'Jenis barang dan jumlahnya',
    'Ukuran atau spesifikasi yang diminta',
    'Lokasi pengiriman',
    'Batas waktu barang harus tersedia',
  ],
  cta: { label: 'Minta penawaran', message: 'Halo, saya ingin meminta penawaran pengadaan furnitur kantor.' },
  link: { label: 'Buka katalog INAPROC', href: site.inaproc },
  faqs: [
    {
      q: 'Bagaimana instansi pemerintah memesan?',
      a: 'Lewat katalog INAPROC kami, atau hubungi kami lebih dulu untuk membahas spesifikasinya.',
    },
    {
      q: 'Apakah usaha swasta bisa memesan?',
      a: 'Bisa. Kirim daftar kebutuhan Anda lewat WhatsApp atau email, lalu kami siapkan penawarannya.',
    },
    {
      q: 'Apakah barangnya selalu tersedia?',
      a: 'Barang dibeli sesuai pesanan, jadi waktunya bergantung pada jenis dan jumlah barang. Perkiraannya kami cantumkan di penawaran.',
    },
  ],
};

export const websitePage: ServicePage = {
  path: '/jasa-pembuatan-website-banjarmasin/',
  title: 'Jasa Pembuatan Website Banjarmasin | Cipta Digital Yanuar',
  description:
    'Jasa pembuatan website resmi di Banjarmasin untuk instansi dan usaha, serta sistem internal kantor. Dikerjakan Calamity Spark, unit digital Cipta Digital Yanuar.',
  heading: 'Jasa Pembuatan Website di Banjarmasin',
  intro:
    'Kami membangun website resmi untuk instansi dan usaha. Pengerjaannya oleh Calamity Spark, unit digital kami, dengan kontrak dan faktur atas nama CV Cipta Digital Yanuar.',
  offersTitle: 'Yang bisa kami buatkan',
  offers: [
    { title: 'Website profil instansi', text: 'Profil, layanan, pengumuman, dan kontak resmi di satu alamat.' },
    { title: 'Website profil usaha', text: 'Memperkenalkan produk dan memudahkan calon pembeli menghubungi Anda.' },
    { title: 'Sistem internal', text: 'Permintaan, persetujuan, dan arsip yang sebelumnya dicatat manual.' },
  ],
  prepareTitle: 'Yang sebaiknya Anda siapkan',
  prepare: [
    'Nama dan logo instansi atau usaha',
    'Daftar halaman yang dibutuhkan',
    'Contoh website yang Anda sukai',
    'Domain, kalau sudah punya',
  ],
  cta: { label: 'Bahas website Anda', message: 'Halo, saya ingin membahas pembuatan website.' },
  faqs: [
    {
      q: 'Berapa biaya pembuatan website?',
      a: 'Bergantung pada jumlah halaman dan fiturnya. Rinciannya kami kirim dalam penawaran setelah kebutuhan Anda jelas.',
    },
    {
      q: 'Siapa yang mengerjakan website?',
      a: 'Calamity Spark, unit digital kami. Kontrak dan faktur tetap melalui CV Cipta Digital Yanuar.',
    },
    {
      q: 'Apakah melayani instansi pemerintah?',
      a: 'Ya. Kami melayani instansi pemerintah dan usaha swasta.',
    },
  ],
};
