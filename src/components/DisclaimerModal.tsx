import React from 'react';
import { MessageCircle, ShieldAlert, X } from 'lucide-react';
import type { AdminWaPreset } from './FloatingAdminWA';

interface DisclaimerModalProps {
  onClose: () => void;
  onOpenAdminWa: (preset?: AdminWaPreset) => void;
}

const SECTIONS: Array<{ title: string; items: string[] }> = [
  {
    title: '1. Tanggung Jawab Transaksi (Penjual & Pembeli)',
    items: [
      'Pengelola Web Lapak UMKM/IKM Caringin maupun Pengurus/Admin hanya bertindak sebagai penyedia media informasi, katalog, dan ruang promosi usaha antar pelaku UMKM/IKM serta masyarakat.',
      'Segala transaksi yang terjadi antara Penjual dan Pembeli — termasuk kesepakatan harga, kualitas & keaslian barang/jasa, pembayaran, pengiriman, garansi, hingga potensi sengketa atau kerugian — sepenuhnya merupakan tanggung jawab pribadi masing-masing pihak.',
      'Kami mengimbau seluruh pengguna untuk selalu berhati-hati, memverifikasi identitas lawan transaksi, mengecek barang terlebih dahulu, serta mengutamakan metode COD (Bayar di Tempat) di area aman Kecamatan Caringin.',
    ],
  },
  {
    title: '2. Etika Konten & Larangan Postingan',
    items: [
      'Setiap postingan produk/jasa, diskusi, komentar, foto, maupun update status dilarang keras mengandung unsur SARA (Suku, Agama, Ras, dan Antargolongan) atau ujaran kebencian.',
      'Dilarang mengunggah konten yang mengandung pornografi, asusila, kekerasan, kekerasan seksual, pelecehan, perundungan, maupun ancaman dalam bentuk apa pun.',
      'Dilarang memuat konten yang melanggar norma agama, kesusilaan, adat maupun budaya setempat.',
      'Dilarang menyebarkan hoaks, fitnah, pencemaran nama baik, spam berlebihan, atau informasi menyesatkan.',
    ],
  },
  {
    title: '3. Produk, Jasa & Aktivitas Terlarang',
    items: [
      'Dilarang menjual atau mempromosikan barang/jasa ilegal, fiktif, tiruan yang menipu, obat/zat terlarang, senjata tajam/berbahaya, konten bajakan, maupun perjudian.',
      'Dilarang mempromosikan skema penipuan, investasi bodong, atau menyertakan tautan berbahaya/phishing (termasuk pada kolom Link Produk / Affiliate).',
    ],
  },
  {
    title: '4. Hak Moderasi Pengelola & Pengurus',
    items: [
      'Pengelola maupun Pengurus/Admin berhak menurunkan, menyembunyikan, mengedit status, atau menghapus iklan, diskusi, komentar, dan update status tanpa pemberitahuan sebelumnya jika dinilai melanggar ketentuan atau merugikan komunitas.',
      'Pengguna yang melakukan pelanggaran berat atau berulang dapat dicabut status verifikasi Anggota UMKM-nya atau diblokir dari platform.',
      'Pelaporan terkait pelanggaran konten atau indikasi penipuan dapat disampaikan langsung kepada Admin melalui tombol WhatsApp Admin.',
    ],
  },
  {
    title: '5. Privasi, Keamanan Akun & Tautan Eksternal',
    items: [
      'Jaga kerahasiaan data pribadi dan keuangan Anda. Jangan pernah membagikan kode OTP, PIN, kata sandi, atau data sensitif lainnya di forum publik maupun kolom komentar.',
      'Tautan eksternal (seperti link affiliate, toko online luar, atau website pribadi Anggota UMKM) berada di luar kendali dan tanggung jawab Pengelola Web Lapak UMKM/IKM Caringin.',
    ],
  },
  {
    title: '6. Persetujuan & Pembaruan Ketentuan',
    items: [
      'Dengan mendaftar, mengakses, bertransaksi, atau memposting konten di Lapak UMKM/IKM Caringin, pengguna dianggap telah membaca, memahami, dan menyetujui seluruh isi Disclaimer ini.',
      'Pengelola berhak menyesuaikan atau memperbarui isi Disclaimer dan Ketentuan Penggunaan sewaktu-waktu demi menjaga kenyamanan dan keamanan komunitas pelaku UMKM/IKM Kecamatan Caringin.',
    ],
  },
];

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ onClose, onOpenAdminWa }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Disclaimer dan Ketentuan Penggunaan Lapak UMKM/IKM Caringin"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-2xl max-h-[90vh] bg-white rounded-t-3xl sm:rounded-2xl overflow-hidden flex flex-col border border-[#C6DCEF] shadow-2xl shadow-black/35">
        {/* Header */}
        <div className="bg-[#073B68] border-b border-[#D4AF37]/30 shrink-0">
          <div className="w-10 h-1 bg-[#2B82C2] rounded-full mx-auto mt-2.5 sm:hidden" />
          <div className="flex items-start justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#E2C158] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-base sm:text-lg font-bold text-[#F8FBFF]">
                  Disclaimer &amp; Ketentuan Penggunaan
                </h2>
                <p className="mt-0.5 text-xs text-[#CBE5FA]">
                  Lapak UMKM/IKM Caringin · Forum UMKM/IKM Kecamatan Caringin
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#CBE5FA] hover:bg-[#0E5A94]"
              aria-label="Tutup Disclaimer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4 text-sm text-[#0B2942]">
          <p className="rounded-xl bg-[#EFF6FC] border border-[#C6DCEF] px-4 py-3 text-xs sm:text-sm text-[#204A6E] leading-relaxed">
            Mohon luangkan waktu sejenak untuk membaca ketentuan ini sebelum bertransaksi atau membuat postingan di{' '}
            <strong className="text-[#0B2942]">Lapak UMKM/IKM Caringin</strong> agar seluruh pelaku usaha, Anggota UMKM, dan pembeli tetap aman, nyaman, serta saling menjaga nama baik Forum UMKM/IKM Kecamatan Caringin.
          </p>

          <div className="space-y-4">
            {SECTIONS.map((section) => (
              <section
                key={section.title}
                className="rounded-xl border border-[#C6DCEF] bg-[#F4F9FE] p-4"
              >
                <h3 className="font-display text-sm font-bold text-[#0B5EA8]">{section.title}</h3>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-[13px] text-[#204A6E] leading-relaxed list-disc list-inside">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-[#C6DCEF] bg-[#F4F9FE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdminWa({
                topic: 'Laporan Iklan Fiktif',
                message:
                  'Halo Admin Lapak UMKM/IKM Caringin, saya ingin melaporkan pelanggaran konten / indikasi penipuan di platform.',
              });
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-[#0B5EA8]/35 bg-white text-xs sm:text-sm font-semibold text-[#0B5EA8] hover:bg-[#E0F0FC] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Laporkan ke WA Admin
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-xl bg-[#0B5EA8] text-[#F8FBFF] text-xs sm:text-sm font-semibold hover:bg-[#084B8A] transition-colors"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
