# Design System dan Arsitektur Komponen PEI Sinergi

## 1. Tujuan dokumentasi

Dokumen ini menetapkan pedoman perancangan, penamaan, pengembangan, penggunaan, dan pemeliharaan komponen antarmuka (UI components) untuk website PEI Sinergi.

Tujuan utamanya:
- Menciptakan identitas visual yang konsisten dan profesional.
- Memungkinkan variasi desain tanpa membuat tampilan halaman monoton.
- Menjaga setiap keluarga komponen memiliki karakter visual yang berbeda dan mudah dikenali.
- Mengurangi duplikasi kode dan pekerjaan desain berulang.
- Memudahkan pengembangan seluruh halaman layanan, termasuk 15 layanan yang telah diinventarisasi.
- Menjaga responsivitas, aksesibilitas, performa, dan kemudahan pemeliharaan.

Dokumen ini menjadi pedoman terpisah dari strategi konten layanan. Strategi konten mengatur apa yang disampaikan; dokumen ini mengatur bagaimana konten disajikan melalui sistem komponen dan visual.

## 2. Prinsip dasar arsitektur komponen

### 2.1 Base component dan component variants

Setiap keluarga komponen memiliki satu komponen dasar (base component) yang menjadi acuan identitas visual dan perilaku. Turunannya (variants) dikembangkan dari dasar tersebut untuk memenuhi kebutuhan penyajian yang berbeda.

Contoh:
- Base: `Benefit Cards`
- Variants: `Benefit Cards Accent`, `Benefit Cards Numbered`, `Benefit Cards Icon`, `Benefit Cards Featured`, `Benefit Cards Compact`

Varian bukan komponen yang sama sekali baru tanpa hubungan. Varian harus tetap membawa DNA visual dan perilaku keluarga asal.

### 2.2 Identitas keluarga harus dipertahankan

Setiap keluarga komponen wajib memiliki ciri visual yang konsisten. Ciri tersebut dapat mencakup:
- Bentuk dan geometri dasar.
- Gaya border, radius, dan elevasi.
- Pola tata letak dan komposisi.
- Gaya ikon atau ilustrasi.
- Tipografi dan hierarki informasi.
- Perilaku interaksi dan animasi.

Varian boleh mengubah sebagian atribut, tetapi tetap harus dapat dikenali sebagai anggota keluarga yang sama.

### 2.3 Diferensiasi antar-keluarga

Setiap keluarga komponen harus memiliki karakter visual yang cukup berbeda dari keluarga lainnya. Variasi tidak boleh membuat satu keluarga tampak seperti keluarga komponen lain.

Contohnya, Benefit Cards tidak boleh hanya menjadi Process Steps yang diganti warnanya. Keduanya harus memiliki pola visual dan cara menyampaikan informasi yang berbeda:
- Benefit Cards berfokus pada manfaat atau hasil.
- Process Steps berfokus pada urutan, tahapan, dan hubungan antar-langkah.
- Scope Cards berfokus pada kategori atau cakupan.
- CTA Section berfokus pada ajakan dan tindakan berikutnya.

### 2.4 Variasi harus memiliki alasan

Jangan membuat varian hanya untuk menambah jumlah komponen atau sekadar mengganti warna. Setiap varian harus memiliki tujuan komunikasi, kebutuhan tata letak, atau konteks penggunaan yang jelas.

## 3. Sistem penamaan komponen

### 3.1 Pola penamaan

Nama varian harus mempertahankan nama keluarga komponen dan menambahkan modifier yang menjelaskan perbedaannya.

Pola yang disarankan:
- `[Component] [Variant]` — contoh: `Benefit Cards Accent`.
- `[Variant] [Component]` dapat digunakan bila lebih sesuai dengan konvensi kode proyek, tetapi satu pola harus dipilih dan diterapkan konsisten.

Nama harus deskriptif, singkat, mudah dipahami, dan tidak berdasarkan warna semata jika fungsi atau komposisinya lebih penting.

### 3.2 Nama harus menjelaskan karakter atau fungsi

Contoh modifier:
- `Accent`: penekanan aksen visual.
- `Numbered`: memakai nomor sebagai penanda.
- `Icon`: ikon menjadi elemen utama.
- `Featured`: satu item mendapat penekanan.
- `Compact`: kepadatan dan ukuran lebih ringkas.
- `Split`: komposisi terbagi menjadi dua area.
- `Centered`: komposisi terpusat.
- `Horizontal` / `Vertical`: arah susunan.
- `Image`: memakai gambar sebagai bagian utama.

Hindari nama yang tidak menjelaskan maksud seperti `Variant 2`, `New Card`, atau `Blue Version`.

### 3.3 Konsistensi nama di desain dan kode

Nama pada dokumentasi, design file, komponen kode, dan referensi penggunaan harus konsisten atau memiliki pemetaan yang jelas. Sebelum menetapkan konvensi file dan ekspor komponen, audit framework dan pola penamaan yang sudah digunakan repository.

## 4. Katalog keluarga komponen

Daftar berikut merupakan rancangan awal. Ini bukan instruksi untuk membuat seluruh varian sekaligus. Implementasi ditentukan berdasarkan kebutuhan nyata halaman dan audit repository.

| Keluarga komponen | Fungsi utama | Contoh varian |
|---|---|---|
| Hero | Memperkenalkan layanan dan pesan utama | Hero Split, Hero Centered, Hero Visual |
| Benefit Cards | Menjelaskan manfaat | Benefit Cards Accent, Benefit Cards Numbered, Benefit Cards Icon, Benefit Cards Featured, Benefit Cards Compact |
| Problem Section | Menggambarkan tantangan atau kebutuhan audiens | Problem Section List, Problem Section Split |
| Scope Cards | Menjelaskan ruang lingkup | Scope Cards Grid, Scope Cards Featured |
| Process Steps | Menjelaskan tahapan proses | Process Steps Horizontal, Process Steps Vertical |
| Industry Cards | Menampilkan sektor atau jenis organisasi | Industry Cards Image, Industry Cards Minimal |
| FAQ Accordion | Menyajikan pertanyaan dan jawaban | FAQ Accordion Default, FAQ Accordion Highlight |
| CTA Section | Mengarahkan pengunjung ke tindakan berikutnya | CTA Section Split, CTA Section Banner |
| Breadcrumb | Menunjukkan posisi halaman dalam struktur situs | Breadcrumb Default, Breadcrumb Compact |
| Trust/Proof Section | Menampilkan bukti atau informasi pendukung yang benar-benar tersedia | Trust Section Logos, Trust Section Metrics |
| Testimonial | Menampilkan pengalaman klien yang sah dan dapat diverifikasi | Testimonial Quote, Testimonial Cards |

Catatan: Trust metrics, logo klien, testimonial, sertifikasi, dan klaim pengalaman hanya boleh ditampilkan jika datanya benar, mendapat izin bila diperlukan, dan dapat diverifikasi. Jangan membuat data atau bukti sosial fiktif.

## 5. Pedoman visual setiap keluarga

### 5.1 Hero

Fungsi: menyampaikan nama layanan, proposisi nilai singkat, dan CTA utama.

Karakter:
- Memiliki hierarki judul yang paling kuat di halaman.
- Visual utama relevan dengan standar atau sektor layanan.
- CTA terlihat jelas.
- Tidak mengambil pola kartu berulang yang menjadi ciri Benefit Cards.

### 5.2 Benefit Cards

Fungsi: menyampaikan manfaat konsultasi atau penerapan sistem manajemen.

Karakter:
- Setiap kartu menyampaikan satu manfaat yang jelas.
- Judul singkat dan uraian ringkas.
- Dapat menggunakan ikon, nomor, aksen warna, atau penekanan satu kartu.
- Tetap mempertahankan struktur keluarga kartu manfaat.

### 5.3 Problem Section

Fungsi: membantu pengunjung mengenali tantangan yang relevan.

Karakter:
- Mengutamakan narasi masalah, indikator, atau daftar tantangan.
- Gunakan komposisi editorial, visual kontekstual, atau daftar terstruktur.
- Hindari tampilan yang terlalu mirip dengan kartu manfaat.

### 5.4 Scope Cards

Fungsi: menjelaskan area atau ruang lingkup pendampingan.

Karakter:
- Mengelompokkan cakupan berdasarkan kategori.
- Memperjelas batas dan isi setiap area.
- Dapat memakai grid, kategori, atau kartu unggulan.

### 5.5 Process Steps

Fungsi: memperlihatkan urutan pendampingan PEI Sinergi.

Karakter:
- Urutan harus terbaca jelas.
- Nomor, garis penghubung, timeline, atau indikator progres dapat digunakan.
- Jangan mengubahnya menjadi kartu manfaat biasa.

### 5.6 Industry Cards

Fungsi: menunjukkan sektor atau jenis organisasi yang relevan.

Karakter:
- Menggunakan foto, ilustrasi, atau simbol sektor yang kontekstual.
- Identitas visual sektor harus membantu pengunjung mengenali konteks.
- Hindari visual generik yang tidak terkait dengan layanan.

### 5.7 FAQ Accordion

Fungsi: menyajikan jawaban atas pertanyaan umum dengan hemat ruang.

Karakter:
- Interaksi buka/tutup jelas.
- Mendukung keyboard dan pembaca layar.
- Status terbuka/tertutup dapat dikenali secara visual.
- Konten jawaban tetap tersedia dan terbaca oleh mesin pencari sesuai implementasi teknis.

### 5.8 CTA Section

Fungsi: mengajak pengunjung melakukan langkah berikutnya, misalnya konsultasi.

Karakter:
- Memiliki kontras visual dan hierarki ajakan yang jelas.
- Teks tindakan spesifik.
- Tidak menyerupai Hero; CTA biasanya lebih ringkas dan fokus pada konversi.

## 6. Aturan variasi visual

Variasi dapat dilakukan melalui:
1. Warna aksen dan latar.
2. Komposisi dan susunan elemen.
3. Bentuk atau perlakuan visual pendukung.
4. Ikon, ilustrasi, foto, atau nomor.
5. Ukuran dan kepadatan konten.
6. Penekanan pada item tertentu.
7. Interaksi dan animasi yang relevan.

Batasan:
- Jangan mengubah seluruh atribut sekaligus hingga identitas keluarga hilang.
- Jangan hanya mengandalkan warna untuk membedakan varian.
- Jangan memakai warna sebagai satu-satunya pembawa makna.
- Pastikan kontras teks memadai.
- Jangan menambahkan animasi yang mengganggu, memperlambat, atau menghalangi akses konten.
- Hormati preferensi reduced motion pada perangkat pengguna.
- Hindari dekorasi yang membuat halaman berat atau mengalihkan perhatian dari informasi layanan.

## 7. Design tokens dan konsistensi global

Sebelum implementasi luas, audit sistem desain yang sudah ada. Jika belum tersedia atau belum konsisten, definisikan design tokens untuk:
- Warna brand, warna netral, warna aksen, status, dan latar.
- Tipografi: font family, ukuran, weight, line-height, dan skala heading.
- Spacing dan ukuran layout.
- Border, radius, dan shadow.
- Breakpoints dan lebar konten.
- Durasi, easing, dan aturan motion.
- Z-index dan aturan layering.

Gunakan token bersama daripada menetapkan nilai berbeda secara acak pada setiap komponen. Jangan mengubah identitas brand sebelum memeriksa aset dan gaya yang sudah digunakan website.

## 8. Responsivitas dan aksesibilitas

Semua komponen dan variannya wajib:
- Berfungsi pada desktop, tablet, dan mobile.
- Memiliki urutan konten yang masuk akal pada layar kecil.
- Menghindari overflow horizontal yang tidak disengaja.
- Menggunakan elemen HTML semantik.
- Memiliki label dan nama aksesibel untuk kontrol interaktif.
- Dapat dioperasikan menggunakan keyboard.
- Memiliki focus state yang terlihat.
- Menjaga rasio kontras yang memadai.
- Menyediakan alt text yang sesuai untuk gambar informatif; gambar dekoratif menggunakan alt kosong.
- Tidak menyampaikan informasi penting hanya melalui warna atau animasi.
- Menghormati pengaturan reduced motion.

## 9. Performa dan pengelolaan aset visual

- Pilih gambar yang relevan dengan layanan dan sektor, bukan sekadar stok dekoratif.
- Gunakan ukuran gambar yang sesuai dengan konteks tampil.
- Optimalkan format dan kompresi gambar.
- Terapkan lazy loading untuk gambar di luar area awal bila sesuai.
- Hindari animasi berat dan dependensi yang tidak diperlukan.
- Pastikan visual tidak menyebabkan layout shift yang mengganggu.
- Gunakan nama file yang deskriptif dan alt text yang menjelaskan fungsi gambar.
- Pastikan lisensi dan hak penggunaan aset jelas.

## 10. Cara menentukan apakah perlu membuat varian

Buat varian baru jika setidaknya ada kebutuhan yang jelas, misalnya:
- Konteks konten berbeda secara bermakna.
- Hirarki informasi berbeda.
- Kebutuhan layout berbeda.
- Ada kebutuhan aksesibilitas atau interaksi yang tidak dapat dipenuhi base component.
- Penggunaan berulang membuktikan varian tersebut berguna.

Jangan membuat varian baru jika perbedaannya hanya satu nilai sederhana yang seharusnya menjadi prop atau token. Gunakan props/configuration untuk perbedaan konten dan atribut sederhana; gunakan varian terdefinisi untuk perbedaan komposisi atau perilaku yang bermakna.

## 11. Workflow pengembangan

1. Audit repository: framework, struktur folder, routing, komponen, styling, aset, dan pola yang telah tersedia.
2. Petakan komponen existing: pertahankan, refactor, perluas, atau buat baru.
3. Tetapkan design tokens dan konvensi penamaan yang sesuai dengan arsitektur existing.
4. Rancang base component dan varian yang benar-benar diperlukan.
5. Bangun katalog/demonstrasi komponen agar tampilan dan perilakunya dapat diperiksa.
6. Terapkan komponen pada halaman pilot **Konsultan ISO 9001**.
7. Evaluasi keterbacaan, diferensiasi visual, responsivitas, aksesibilitas, performa, dan kemudahan reuse.
8. Perbaiki sistem komponen berdasarkan hasil evaluasi.
9. Gunakan sistem yang telah stabil untuk halaman layanan lainnya.
10. Dokumentasikan keputusan, contoh penggunaan, dan perubahan varian.

Pengembangan komponen dan halaman pilot dapat berjalan beriringan setelah fondasi dasar tersedia. Halaman pilot menjadi pengujian nyata, bukan alasan untuk membuat seluruh komponen secara spekulatif di awal.

## 12. Dokumentasi minimum untuk setiap komponen

Setiap keluarga komponen yang diterapkan perlu memiliki catatan:
- Nama dan tujuan komponen.
- Masalah komunikasi yang diselesaikan.
- Struktur dan anatomi komponen.
- Base component dan daftar varian.
- Perbedaan visual serta alasan setiap varian.
- Props atau konfigurasi yang didukung.
- Contoh penggunaan dan kondisi yang tidak sesuai.
- Perilaku responsif.
- Interaksi, keyboard, dan aksesibilitas.
- Aturan motion.
- Contoh konten yang realistis.
- Status implementasi dan catatan pengujian.

## 13. Kriteria penerimaan

Komponen atau varian dapat dianggap siap jika:
- Tujuan dan penggunaannya jelas.
- Identitas keluarga tetap terjaga.
- Tidak membingungkan atau menyerupai keluarga komponen lain.
- Perbedaannya dari varian lain memiliki alasan yang jelas.
- Konten dapat dipindai dan dipahami dengan cepat.
- Responsif pada ukuran layar utama.
- Memenuhi kebutuhan aksesibilitas.
- Tidak menimbulkan beban performa yang tidak perlu.
- Menggunakan token dan pola kode proyek secara konsisten.
- Telah diuji pada konteks halaman layanan yang nyata.

## 14. Hubungan dengan dokumen strategi konten layanan

Dokumen ini melengkapi `docs/strategi-konten-layanan-iso.md`.

- Dokumen strategi konten layanan mengatur inventaris layanan, struktur isi, posisi PEI Sinergi, SEO, JSON-LD, dan alur produksi konten.
- Dokumen Design System dan Arsitektur Komponen ini mengatur keluarga komponen, varian, identitas visual, penamaan, aksesibilitas, responsivitas, dan workflow implementasi UI.

Keduanya harus digunakan bersama saat mengembangkan halaman layanan. PEI Sinergi tetap diposisikan sebagai konsultan/pendamping sistem manajemen, bukan lembaga sertifikasi; komponen visual dan konten tidak boleh menyiratkan bahwa PEI Sinergi menerbitkan sertifikat atau menjamin hasil sertifikasi.

## 15. Prinsip penutup

**Satu keluarga komponen memiliki satu identitas desain utama. Variannya boleh berbeda dalam warna, komposisi, aksen, ukuran, atau cara penyajian, tetapi tetap mempertahankan DNA keluarga dan tidak mengambil karakter visual keluarga komponen lain.**

Prioritaskan sistem komponen yang terukur, mudah digunakan kembali, dan benar-benar membantu pengunjung memahami layanan PEI Sinergi.
