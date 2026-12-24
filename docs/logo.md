# Pedoman Identitas Logo PEI Sinergi

Dokumen ini menjadi acuan makna, spesifikasi teknis, dan penggunaan logo PEI Sinergi pada website serta media digital. Spesifikasi aset di bawah mengacu pada file yang saat ini tersimpan di repository.

## 1. Identitas dan konsep

**Nama konsep: Synergy & Excellence**

Logo PEI Sinergi menggambarkan dua unsur yang berbeda namun saling melengkapi. Bentuk geometris biru dan hijau tersusun dari jalur-jalur bersudut yang saling menghadap, berjalin, dan membentuk satu kesatuan visual. Ruang negatif di bagian tengah menjadi titik temu kedua unsur tersebut.

Konsep ini menyampaikan bahwa hasil organisasi yang unggul tidak berdiri sendiri. Hasil tersebut dibangun melalui kerja sama, penyelarasan proses, penerapan sistem manajemen, dan perbaikan yang konsisten.

### Makna utama

- **Synergy (sinergi):** dua kelompok bentuk yang berbeda bergerak saling mendekat dan terhubung. Ini melambangkan kolaborasi antara organisasi, manusia, proses, dan sistem manajemen.
- **Excellence (keunggulan):** pengulangan jalur geometris yang teratur mencerminkan konsistensi, disiplin, ketelitian, dan upaya meningkatkan kinerja.
- **Kesatuan:** bentuk biru dan hijau tetap memiliki karakter masing-masing, tetapi bersama-sama membentuk satu simbol. Perbedaan peran dapat menghasilkan tujuan bersama.
- **Keterhubungan proses:** garis-garis yang berjalin menyiratkan bahwa proses organisasi saling terkait dan perlu dikelola sebagai sebuah sistem.
- **Ruang untuk berkembang:** ruang negatif di tengah memberi kesan terbuka; sistem dapat dievaluasi, diselaraskan, dan ditingkatkan.

Logo merupakan identitas perusahaan konsultan dan pendamping sistem manajemen. Logo **tidak** menyatakan bahwa PEI Sinergi adalah lembaga sertifikasi, penerbit sertifikat, atau pihak yang memberikan akreditasi.

## 2. Deskripsi visual

Simbol tersusun dari dua kelompok garis geometris tebal:

1. **Kelompok biru** berada terutama di sisi kiri dan bagian atas. Jalurnya membentuk rangkaian sudut menyerupai puncak dan lintasan berulang yang mengarah ke area tengah.
2. **Kelompok hijau** berada terutama di sisi kanan dan bagian bawah. Jalurnya membentuk rangkaian sudut berulang yang mengarah kembali ke area tengah.
3. **Ruang negatif tengah** menjadi ruang temu visual kedua kelompok. Area kosong ini penting agar jalinan bentuk tetap terbaca dan tidak terasa padat.
4. **Garis tanpa isian** membuat latar belakang terlihat melalui bagian dalam simbol. Karena itu, logo dapat digunakan di atas latar polos tanpa bidang putih bawaan.

Karakter visual: geometris, tegas, modern, seimbang, kolaboratif, dan profesional.

## 3. Spesifikasi warna

Logo utama menggunakan dua warna solid berikut.

| Peran | Nama warna | HEX | RGB | Penggunaan |
|---|---|---|---|---|
| Warna utama 1 | Biru PEI | `#15569A` | `21, 86, 154` | Kelompok bentuk biru |
| Warna utama 2 | Hijau PEI | `#079B50` | `7, 155, 80` | Kelompok bentuk hijau |

### Panduan warna

- Pertahankan kode HEX pada aset utama agar konsisten di seluruh halaman.
- Jangan mengganti warna dengan gradien, tekstur, atau efek tiga dimensi tanpa keputusan identitas merek yang baru.
- Jangan mengubah salah satu kelompok warna sehingga kedua bagian kehilangan pembedanya.
- Untuk penggunaan pada latar berwarna, pastikan kedua warna tetap memiliki kontras yang memadai.
- Untuk kebutuhan cetak, lakukan konversi ke profil CMYK berdasarkan profil warna percetakan yang digunakan. Nilai CMYK tidak ditetapkan di dokumen ini karena hasil konversi bergantung pada profil ICC dan kondisi cetak.

## 4. Dimensi dan proporsi aset

Aset logo utama adalah SVG dengan deklarasi:

- **ViewBox:** `0 0 1055 986`
- **Lebar bidang koordinat:** 1055 unit
- **Tinggi bidang koordinat:** 986 unit
- **Rasio aspek:** 1055:986, sekitar **1,070:1**
- **Orientasi:** horizontal sedikit melebar (hampir persegi)
- **Format:** SVG (vektor)
- **Latar:** transparan; tidak ada bidang latar yang digambar di belakang simbol.
- **Warna:** dua isian solid, biru dan hijau.

SVG menggunakan elemen path dan atribut `fill`; logo tidak bergantung pada font eksternal. Ukuran tampil dapat diperbesar atau diperkecil tanpa kehilangan ketajaman sebagaimana gambar raster.

### Ukuran pada header website

Implementasi saat ini pada `src/layouts/BaseLayout.astro` menggunakan elemen gambar dengan:

- Atribut `width="48"`
- Atribut `height="45"`
- CSS `width: 2.75rem`
- CSS `height: 2.75rem`
- `object-fit: contain`

Dengan asumsi ukuran root browser 16 px, ukuran CSS aktual adalah **44 × 44 CSS px**. Atribut HTML 48 × 45 merupakan dimensi intrinsik/cadangan; ukuran CSS mengendalikan ukuran tampil. Karena rasio aset sekitar 1,070:1, `object-fit: contain` mempertahankan proporsi dan menyisakan sedikit ruang vertikal di dalam kotak 44 × 44 px.

## 5. Pedoman ukuran dan ruang kosong

Panduan berikut merupakan rekomendasi penggunaan, bukan batas teknis yang tertanam di dalam SVG.

- **Header desktop:** ukuran sekitar 44–48 px pada sisi terpanjang dapat digunakan sebagai titik awal; sesuaikan dengan tinggi header dan wordmark.
- **Area identitas besar:** gunakan ukuran yang cukup agar jalinan garis dan ruang negatif tengah tetap mudah dikenali.
- **Favicon:** simbol dapat digunakan pada ukuran kecil, tetapi detail garis perlu diperiksa pada tab browser dan layar beresolusi rendah.
- **Ukuran minimum digital yang disarankan:** 24 px pada sisi terpanjang untuk penggunaan darurat. Untuk identifikasi yang lebih nyaman, utamakan 32 px atau lebih.
- **Clear space:** sisakan ruang kosong sekurang-kurangnya sebesar 10% dari lebar logo pada setiap sisi. Jaga agar teks, garis, tepi komponen, atau ikon lain tidak masuk ke area ini.

Jika logo tampil terlalu kecil, jangan menipiskan garis atau mengubah susunan bentuk. Naikkan ukuran atau gunakan penempatan yang lebih lapang.

## 6. Latar belakang dan variasi penggunaan

### Penggunaan yang dianjurkan

- Latar putih atau warna netral yang terang.
- Latar polos dengan kontras cukup terhadap biru dan hijau.
- Logo SVG transparan tanpa kotak latar tambahan.
- Penempatan berdampingan dengan nama PEI Sinergi sebagai wordmark HTML atau teks terpisah.

### Penggunaan yang harus dihindari

- Meregangkan logo hanya secara horizontal atau vertikal.
- Memutar, memiringkan, atau mengubah susunan kelompok biru dan hijau.
- Mengganti warna tanpa pedoman identitas yang disetujui.
- Menambahkan bayangan, bevel, outline, atau efek dekoratif yang mengubah karakter logo.
- Menempatkan logo di atas foto atau pola yang membuat garis sulit dibaca.
- Menambahkan bidang putih permanen pada file logo transparan.
- Memotong sebagian simbol atau menutupi ruang negatif di tengah.

Versi monokrom atau versi khusus untuk latar gelap belum ditetapkan sebagai aset resmi. Jangan membuat variasi tersebut secara ad hoc; siapkan dan tinjau sebagai pekerjaan identitas tersendiri bila diperlukan.

## 7. Aset dan lokasi di repository

| Aset | Lokasi | Fungsi |
|---|---|---|
| Logo utama | `public/images/brand/pei-sinergi-logo.svg` | Simbol logo untuk website dan media digital |
| Favicon | `public/favicon.svg` | Ikon identitas pada browser |
| Implementasi header | `src/layouts/BaseLayout.astro` | Menampilkan simbol dan label brand di header |
| Pedoman ini | `docs/logo.md` | Acuan makna dan spesifikasi logo |

### Implementasi header

Header memuat SVG melalui path publik:

`/images/brand/pei-sinergi-logo.svg`

Nama brand ditampilkan sebagai teks HTML dari properti `footer.brandLabel`, bukan sebagai bagian dari file SVG. Pemisahan ini membuat nama brand tetap dapat diakses, dicari, dan ditata secara responsif.

### Favicon

`public/favicon.svg` menggunakan bentuk dan warna simbol yang sama dengan logo utama. Favicon adalah penggunaan simbol pada konteks ukuran kecil; periksa keterbacaannya pada berbagai browser karena favicon saat ini memakai bidang koordinat yang sama dengan aset utama, bukan versi mikro yang disederhanakan.

## 8. Aksesibilitas dan implementasi

- Gambar logo pada header saat ini menggunakan `alt=""` karena berada di dalam tautan brand yang memiliki `aria-label` dari label brand.
- Tautan logo mengarah ke halaman utama (`/`).
- Pertahankan nama brand dalam teks HTML agar identitas tidak hanya tersedia sebagai gambar.
- Jangan menghapus label aksesibel tautan ketika mengubah komponen header.
- Jika logo digunakan di luar tautan brand, berikan teks alternatif yang sesuai, misalnya `Logo PEI Sinergi`.

## 9. Prinsip konsistensi merek

Dalam setiap penggunaan, logo harus menyampaikan sinergi, keteraturan, dan keunggulan melalui bentuk aslinya. Konsistensi ukuran, warna, proporsi, ruang kosong, dan konteks penempatan lebih penting daripada penambahan efek visual.

Setiap perubahan pada geometri, warna utama, atau varian logo perlu diperlakukan sebagai perubahan identitas dan didokumentasikan sebelum diterapkan ke seluruh aset.

---

**Status dokumen:** pedoman teknis berdasarkan aset SVG yang saat ini berada di repository. Rekomendasi ukuran minimum dan clear space adalah panduan operasional awal, bukan hasil pengukuran standar cetak atau pengujian formal keterbacaan.
