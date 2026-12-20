import type { Timestamp } from 'firebase/firestore';

export type JurusanOption =
  | 'Kuliner & Makanan'
  | 'Kopi & Minuman'
  | 'Fashion & Konveksi'
  | 'Kerajinan & Kriya'
  | 'Pertanian & Hasil Bumi'
  | 'Jasa & Perdagangan'
  | 'Produk Digital & Kreatif'
  | 'Lainnya';

export const JURUSAN_OPTIONS: JurusanOption[] = [
  'Kuliner & Makanan',
  'Kopi & Minuman',
  'Fashion & Konveksi',
  'Kerajinan & Kriya',
  'Pertanian & Hasil Bumi',
  'Jasa & Perdagangan',
  'Produk Digital & Kreatif',
  'Lainnya',
];

export type ListingCategory =
  | 'Kuliner & Jajanan'
  | 'Fashion & Batik'
  | 'Jasa & Servis'
  | 'Elektronik & Gadget'
  | 'Produk Digital'
  | 'Rumah Tangga'
  | 'Preloved';

export const CATEGORY_OPTIONS: ListingCategory[] = [
  'Kuliner & Jajanan',
  'Fashion & Batik',
  'Jasa & Servis',
  'Elektronik & Gadget',
  'Produk Digital',
  'Rumah Tangga',
  'Preloved',
];

export type ListingCondition = 'Baru' | 'Pre-Order' | 'Bekas Layak' | 'Jasa';
export const CONDITION_OPTIONS: ListingCondition[] = ['Baru', 'Pre-Order', 'Bekas Layak', 'Jasa'];

export type PaymentMethod =
  | 'COD / Bayar di Tempat'
  | 'Bayar Setelah Sampai'
  | 'COD + Transfer'
  | 'Transfer';
export const PAYMENT_OPTIONS: PaymentMethod[] = [
  'COD / Bayar di Tempat',
  'Bayar Setelah Sampai',
  'COD + Transfer',
  'Transfer',
];

export type ShippingMethod = 'Jasa Pengiriman' | 'Via Email' | 'COD';
export const SHIPPING_OPTIONS: ShippingMethod[] = ['Jasa Pengiriman', 'Via Email', 'COD'];

export const UNIT_OPTIONS = [
  'pcs',
  'kg',
  'gram',
  'box',
  'pack',
  'porsi',
  'loyang',
  'botol',
  'liter',
  'lusin',
  'set',
  'meter',
  'jam',
  'paket',
  'lainnya',
] as const;

export interface ListingVariant {
  name: string;
  unit: string;
  price: number;
}

export type CommunityTopic =
  | 'Dicari / WTB'
  | 'Info Bazar & Kabar'
  | 'Lowongan Kerja'
  | 'Tips Usaha'
  | 'Sapa UMKM';

export const TOPIC_OPTIONS: CommunityTopic[] = [
  'Dicari / WTB',
  'Info Bazar & Kabar',
  'Lowongan Kerja',
  'Tips Usaha',
  'Sapa UMKM',
];

export type VerificationStatus = 'pending' | 'verified' | 'rejected';
export type UserRole = 'member' | 'admin';
export type OperatorRoleLabel = 'Admin' | 'Pengurus' | 'Operator';
export const OPERATOR_ROLE_OPTIONS: OperatorRoleLabel[] = ['Pengurus', 'Operator', 'Admin'];
export type ListingStatus = 'active' | 'sold' | 'removed';
export type InquiryStatus = 'diajukan' | 'diproses' | 'selesai' | 'batal';

export interface AdminOperator {
  uid: string;
  fullName: string;
  email: string;
  roleLabel: OperatorRoleLabel;
  note: string;
  addedBy: string;
  createdAt?: Timestamp;
}

export interface AppSettings {
  groupName: string;
  groupTagline: string;
  adminWhatsapp: string;
  adminName: string;
  codGuidance: string;
  updatedAt?: Timestamp;
}

export const DEFAULT_SETTINGS: AppSettings = {
  groupName: 'Lapak UMKM/IKM Caringin',
  groupTagline: 'Wadah jual beli dan promosi pelaku UMKM & IKM Caringin — rapi, terverifikasi, dan utamakan COD.',
  adminWhatsapp: '6285811391953',
  adminName: 'Admin UMKM/IKM Caringin',
  codGuidance: 'Dilarang berjualan fiktif. Utamakan COD atau bayar setelah barang sampai di titik temu area Caringin.',
};

export interface PublicProfile {
  uid: string;
  displayName: string;
  nickname?: string;
  angkatan: number;
  jurusan: string;
  businessName: string;
  website?: string;
  bio: string;
  cityArea: string;
  photoURL: string;
  verificationStatus: VerificationStatus;
  role: UserRole;
  joinedAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface MemberPrivate {
  uid: string;
  fullName: string;
  nickname?: string;
  email: string;
  contactEmail?: string;
  whatsapp: string;
  angkatan: number;
  jurusan: string;
  proofNote: string;
  verificationStatus: VerificationStatus;
  adminNote: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Listing {
  id: string;
  sellerUid: string;
  sellerName: string;
  sellerAngkatan: number;
  sellerJurusan: string;
  title: string;
  description: string;
  price: number;
  unit?: string;
  variants?: ListingVariant[];
  category: ListingCategory;
  condition: ListingCondition;
  paymentMethod: PaymentMethod;
  shippingMethods?: ShippingMethod[];
  codArea: string;
  contactWa: string;
  affiliateLink?: string;
  photos: string[];
  isCollage: boolean;
  status: ListingStatus;
  ordersCount: number;
  likesCount: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ListingComment {
  id: string;
  listingId: string;
  authorUid: string;
  authorName: string;
  authorAngkatan: number;
  body: string;
  createdAt?: Timestamp;
}

export interface CodInquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  sellerUid: string;
  sellerName: string;
  buyerUid: string;
  buyerName: string;
  buyerWa: string;
  quantity: number;
  selectedVariant?: string;
  selectedUnit?: string;
  shippingMethod?: ShippingMethod;
  meetingPoint: string;
  note: string;
  status: InquiryStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CommunityPost {
  id: string;
  authorUid: string;
  authorName: string;
  authorAngkatan: number;
  authorJurusan: string;
  topic: CommunityTopic;
  title: string;
  content: string;
  status: 'active' | 'archived';
  likesCount: number;
  commentsCount: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PostComment {
  id: string;
  postId: string;
  authorUid: string;
  authorName: string;
  authorAngkatan: number;
  body: string;
  createdAt?: Timestamp;
}

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_umkm_caringin_1797775816978.jpg',
  lapis: '/src/assets/images/product_lapis_bogor_1797744540167.jpg',
  batik: '/src/assets/images/product_batik_bogor_1797744541500.jpg',
  kopi: '/src/assets/images/product_kopi_bogor_1797744542652.jpg',
  tas: '/src/assets/images/product_tas_rajut_1797744541276.jpg',
  dimsum: '/src/assets/images/product_dimsum_frozen_1797744541225.jpg',
} as const;

export const BOOTSTRAP_ADMIN_EMAIL = 'rocky.sastradjumena@gmail.com';

export const SEED_LISTINGS_TEMPLATE: Array<{
  sellerName: string;
  sellerAngkatan: number;
  sellerJurusan: JurusanOption;
  title: string;
  description: string;
  price: number;
  category: ListingCategory;
  condition: ListingCondition;
  paymentMethod: PaymentMethod;
  codArea: string;
  contactWa: string;
  photos: string[];
  isCollage: boolean;
}> = [
  {
    sellerName: 'Rina Sari Dewi',
    sellerAngkatan: 2019,
    sellerJurusan: 'Kuliner & Makanan',
    title: 'Lapis Talas Keju Fresh Harian Caringin',
    description:
      'Dibuat pagi hari tanpa bahan pengawet, tekstur lembut dengan taburan keju parut melimpah. Cocok untuk oleh-oleh keluarga atau sajian arisan warga. Minimal pesan 1 loyang, siap antar titik temu Caringin & sekitar.',
    price: 45000,
    category: 'Kuliner & Jajanan',
    condition: 'Pre-Order',
    paymentMethod: 'COD / Bayar di Tempat',
    codArea: 'Pasar Caringin & Ciherang Pondok',
    contactWa: '',
    photos: [GENERATED_IMAGES.lapis],
    isCollage: false,
  },
  {
    sellerName: 'Hendra Kurniawan',
    sellerAngkatan: 2015,
    sellerJurusan: 'Fashion & Konveksi',
    title: 'Kemeja Batik Motif Daun Hijau Katun Prima',
    description:
      'Kemeja batik modern bahan katun prima adem, jahitan konveksi lokal rapi, tersedia ukuran M, L, XL, dan XXL. Nyaman untuk kerja kantor, kondangan, maupun bazar UMKM Caringin.',
    price: 165000,
    category: 'Fashion & Batik',
    condition: 'Baru',
    paymentMethod: 'COD / Bayar di Tempat',
    codArea: 'Caringin Kota & Muara Jaya',
    contactWa: '',
    photos: [GENERATED_IMAGES.batik],
    isCollage: false,
  },
  {
    sellerName: 'Dwi Prasetyo',
    sellerAngkatan: 2020,
    sellerJurusan: 'Kopi & Minuman',
    title: 'Kopi Arabika Gunung Salak Sangrai Medium 250g',
    description:
      'Biji kopi arabika pilihan dari petani kaki Gunung Salak, disangrai batch kecil setiap Jumat. Tersedia bentuk biji utuh atau giling V60 / tubruk. Aroma cokelat dan karamel halus.',
    price: 78000,
    category: 'Kuliner & Jajanan',
    condition: 'Baru',
    paymentMethod: 'Bayar Setelah Sampai',
    codArea: 'Cimande & Simpang Caringin',
    contactWa: '',
    photos: [GENERATED_IMAGES.kopi],
    isCollage: false,
  },
  {
    sellerName: 'Nadia Puspita',
    sellerAngkatan: 2018,
    sellerJurusan: 'Kerajinan & Kriya',
    title: 'Tas Tote Makrame Rajut Tangan Sage & Linen',
    description:
      'Anyaman tangan rapi menggunakan tali katun tebal, furing kain kanvas kuat di bagian dalam dengan saku HP. Bisa request warna untuk kado atau suvenir komunitas dan instansi.',
    price: 135000,
    category: 'Fashion & Batik',
    condition: 'Baru',
    paymentMethod: 'COD + Transfer',
    codArea: 'Lemah Duhur & Pasar Caringin',
    contactWa: '',
    photos: [GENERATED_IMAGES.tas],
    isCollage: false,
  },
  {
    sellerName: 'Fajar Ramadhan',
    sellerAngkatan: 2021,
    sellerJurusan: 'Kuliner & Makanan',
    title: 'Dimsum Ayam Udang Rumahan Isi 10 + Chili Oil',
    description:
      'Dimsum padat daging ayam dan udang segar tanpa campuran berlebih. Dikemas frozen higienis lengkap dengan chili oil gurih pedas. Siap kukus 10 menit, bayar setelah barang sampai.',
    price: 38000,
    category: 'Kuliner & Jajanan',
    condition: 'Baru',
    paymentMethod: 'Bayar Setelah Sampai',
    codArea: 'Caringin & Ciherang Pondok',
    contactWa: '',
    photos: [GENERATED_IMAGES.dimsum],
    isCollage: false,
  },
];

export const SEED_POSTS_TEMPLATE: Array<{
  authorName: string;
  authorAngkatan: number;
  authorJurusan: JurusanOption;
  topic: CommunityTopic;
  title: string;
  content: string;
}> = [
  {
    authorName: 'Admin UMKM/IKM Caringin',
    authorAngkatan: 2020,
    authorJurusan: 'Jasa & Perdagangan',
    topic: 'Info Bazar & Kabar',
    title: 'Aturan Baru Posting Lapak: Maksimal 3 Foto & Prioritas COD',
    content:
      'Assalamualaikum rekan pelaku UMKM dan IKM Caringin. Agar obrolan grup WA tetap nyaman dan tidak tertumpuk iklan, semua katalog produk kini bisa diunggah di aplikasi Lapak UMKM/IKM Caringin ini. Cukup maksimal 3 foto per iklan (gunakan fitur kolase otomatis jika varian banyak), dilarang jualan fiktif, dan selalu utamakan COD atau bayar setelah barang sampai.',
  },
  {
    authorName: 'Dwi Prasetyo',
    authorAngkatan: 2020,
    authorJurusan: 'Kopi & Minuman',
    topic: 'Dicari / WTB',
    title: 'Dicari Jasa Cetak Stiker Label Tahan Air Area Caringin',
    content:
      'Halo akang/teteh, lagi cari rekan Anggota UMKM yang punya usaha percetakan stiker vinyl anti air untuk kemasan pouch kopi 250g sekitar 500 pcs. Kalau bisa COD area Pasar Caringin atau Cimande langsung komentar ya.',
  },
  {
    authorName: 'Rina Sari Dewi',
    authorAngkatan: 2019,
    authorJurusan: 'Kuliner & Makanan',
    topic: 'Tips Usaha',
    title: 'Tips Foto Produk Makanan Agar Menarik dalam Kolase 1 Slot',
    content:
      'Untuk teman-teman kuliner, cukup foto dekat jendela di pagi hari supaya warnanya natural. Kalau punya banyak varian kue, susun 4 foto jadi 1 kolase agar katalog tetap rapi dan calon pembeli langsung lihat pilihan rasa sekaligus.',
  },
];
