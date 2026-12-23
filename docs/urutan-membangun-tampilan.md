# Urutan membangun tampilan situs

Urutan ini menjaga desain, renderer, dan `.yml` berkembang bersama. Tujuannya menghasilkan satu halaman nyata yang bisa dilihat lebih dulu, lalu menerapkan pola yang sudah terbukti ke koleksi lain.

## 1. Tetapkan arah visual

- Gunakan [palet oranye](palet-warna.md) sebagai acuan: oranye tua sebagai primary, oranye cerah sebagai aksen, permukaan krem hangat, serta biru tua sebagai warna kontras terbatas. Tentukan tipografi, tingkat formalitas, bentuk card, radius, bayangan, dan gaya foto/ilustrasi.
- Jadikan Material 3 dasar token/komponen dan RampStack sumber pola susunan bento. Buat satu moodboard atau referensi frame sebelum menyebar styling ke semua komponen.
- Catat token warna, ukuran teks, jarak, lebar, radius, serta fokus/hover di CSS bersama. Pastikan integrasi `tailwind-material-3` tidak mengeluarkan peringatan import CSS.
- Kombinasikan bento grid dengan split layout dan komposisi asimetris pada section terpilih. Variasikan span, proporsi teks/gambar, dan posisi kartu; jaga grid tetap responsif dan isi tetap mengikuti urutan baca yang logis.
- Tambahkan gerak sebagai aksen: transisi hover/focus, reveal ringan saat scroll, atau gerak dekoratif terbatas. Konten tetap terlihat tanpa animasi, dan hormati `prefers-reduced-motion`.
- Glassmorphism boleh menjadi lapisan terbatas untuk navigasi/panel di atas media. Efek timbul boleh memberi kedalaman ringan pada card. Jangan memakai neuromorphism berat untuk kontrol penting karena batas dan kontrasnya dapat sulit dibaca. Pastikan permukaan transparan tetap kontras pada setiap gambar/latar.
- Rancang hierarki tipografi dengan skala yang jelas untuk display/H1, H2, H3, isi, label, dan metadata. Tetapkan ukuran responsif, line-height, panjang baris, bobot font, dan jarak antar-heading sebagai token bersama.
- Buat skala spacing konsisten dan cukup whitespace di sekitar hero, section, kelompok card, teks, dan tombol. Kepadatan boleh berbeda pada bento, tetapi gutter dan ritme vertikal tetap mengikuti token yang sama.
- Microinteraction mencakup hover, pressed, focus-visible, active, dan feedback status. Beri transisi singkat pada warna, border, shadow, atau transform kecil; jangan mengandalkan hover saja untuk menyampaikan informasi, dan jangan menggeser layout saat pointer masuk.
- Sediakan state keyboard yang terlihat jelas setara dengan hover. Hormati `prefers-reduced-motion: reduce` dengan mengurangi atau menghapus gerakan non-esensial; hindari parallax atau reveal yang menyembunyikan konten saat JavaScript tidak berjalan.

## 2. Selesaikan kerangka bersama

Periksa dan rapikan yang sudah tersedia: `BaseLayout`, navigasi, footer, `LayoutContainer`, `PageShell`, `SectionShell`, `SharedHero`, dan `ContentCard`. Terapkan kelas semantik, responsive behavior, fokus keyboard, serta sumber teks dari props YAML.

## 3. Selesaikan kontrak blok dan renderer

`src/content.config.ts` sudah mengenali jenis blok, tetapi beberapa struktur item masih dibatasi ke array kosong. Tentukan skema item bento, card listing, ringkasan training/jadwal, gambar, dan isi artikel. Setelah itu buat registry/renderer Astro untuk setiap pasangan `type` + `component`; route membaca data dan meneruskan props, sedangkan renderer tidak menyimpan copy editorial.

Prioritaskan blok halaman yang dibutuhkan beranda: `hero`, `bento`, `listing`, `content-section`, dan `cta`. Lanjutkan FAQ/how-to dan blok khusus koleksi setelah halaman pertama tampil.

## 4. Bangun beranda vertikal pertama

Isi `home.yml` dengan copy nyata dan terverifikasi, urutan blok, aksi yang benar, serta entri layanan/pelatihan yang memang siap ditampilkan. Tetap `draft: true` selama klaim, data, CTA, dan gambar belum disetujui. Jangan memakai lorem ipsum atau placeholder sebagai konten final.

Beranda sebaiknya memperkenalkan manfaat konsultansi, mengarahkan ke layanan utama, menerangkan proses pendampingan, menunjukkan kompetensi/pelatihan yang tersedia, dan mengakhiri dengan CTA yang bisa digunakan. Hindari klaim sertifikasi.

## 5. Isi satu layanan contoh dan hubungkan data

Buat satu entri `services/*.yml` yang paling representatif berdasarkan layanan yang benar-benar ditawarkan. Pakai sebagai contoh menyeluruh untuk hero, lingkup, tahapan, hasil kerja, FAQ, gambar, relasi, dan kalimat footer dinamis. Isi section secara lengkap, bukan hanya metadata.

## 6. Rangkai halaman katalog dan detail

Setelah satu entri layanan dapat dirender dengan baik, gunakan pola komponen yang sama untuk indeks/detail `services`, `trainings`, `schedules`, dan `articles`. Isi data training sebelum jadwal yang merujuk `trainingId`. Gunakan ID global yang sudah dialokasikan dan relasi terverifikasi.

## 7. Tambahkan aset visual yang terencana

Pilih aset hanya setelah struktur dan kebutuhan tiap section jelas. Siapkan WebP sesuai peran gambar, tulis alt yang faktual, cek ukuran/dimensi dan tampilan mobile. Jangan memakai gambar generatif seolah-olah dokumentasi perusahaan atau kegiatan nyata.

## 8. Audit halaman dari atas ke bawah

Periksa desktop, tablet, dan ponsel untuk hierarki H1/H2, komposisi hero, keseimbangan bento, panjang teks, lebar aside, kontras, wrapping tombol, ruang aman navigasi bawah, dan layout shift gambar. Koreksi di komponen/tokens lalu isi YAML sesuai komponen, bukan tambahkan CSS khusus per halaman tanpa alasan.

## 9. Publikasikan setelah konten lengkap

Ubah `draft` ke `false` hanya setelah review fakta, tautan, tanggal UTC, gambar, metadata, dan struktur halaman. Pastikan nav, footer, canonical, JSON-LD, dan sitemap hanya memakai entri terbit.

## Keadaan saat urutan dibuat

Kerangka layout, hero, card, halaman, skema koleksi, dan route indeks/detail sudah ada. Kekosongan utama ada pada renderer blok lengkap, data item pada schema, isi YAML yang masih placeholder, serta audit visual halaman nyata. Jadi langkah berikutnya adalah arah visual dan sistem token, dilanjutkan kontrak/renderer blok, lalu `home.yml` dan satu layanan contoh.
