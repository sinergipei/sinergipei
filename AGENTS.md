# Instruksi repo Konsultan ISO

## Tujuan dan batas bisnis

- Bangun situs konsultan ISO yang informatif, cepat, mudah diakses, dan berbasis konten. Jelaskan layanan pendampingan, pelatihan, jadwal, dan artikel secara akurat.
- Situs ini hanya memasarkan dan menjelaskan jasa konsultansi ISO: pemetaan kebutuhan, perancangan, penerapan, pendampingan, penguatan kompetensi, evaluasi internal, dan perbaikan sistem manajemen. Jangan membuat layanan, halaman, menu, CTA, atau klaim sertifikasi ISO. TNV adalah situs sertifikasi dan hanya boleh menjadi referensi teknis untuk pola komponen, layout, validasi, dan SEO; konten serta model bisnisnya tidak boleh dipindahkan.
- Jangan mengarang identitas perusahaan, kontak, testimoni, klien, akreditasi, harga, jadwal, durasi, hasil pelatihan, atau aturan standar. Bila belum terverifikasi, pertahankan `draft: true` dan nilai `null`/kosong sesuai skema.

## Sebelum mengubah pekerjaan

- Baca kode, skema, konten sejenis, dan dokumen yang terkait. Ikuti pola yang sudah ada; ubah pola hanya bila ada alasan yang jelas.
- Jaga perubahan tetap terfokus. Jangan mengubah layout, CSS global, atau koleksi lain sebagai efek samping edit konten.
- Repo GitHub belum dibuat. Jangan menyalin kebijakan branch, remote, push, atau deploy dari repo referensi. Periksa keadaan Git dan instruksi pengguna saat alur Git kelak ditetapkan.
- Catat keputusan arsitektur dan riset di `docs/`. Lihat `docs/arah-proyek.md`, `docs/audit-model-konten.md`, dan `docs/panduan-template-yml.md`.

## Stack dan arsitektur

- Target: Astro 7, Tailwind CSS 4, `tailwind-material-3`, dan pola grid responsif dari `rampstackco/bento-grid-theme` pada komponen Astro. Material 3 menentukan permukaan komponen; RampStack menentukan susunan bento. Uji integrasi Material 3/Tailwind 4 dan grid bento dalam build sebelum mengandalkannya.
- Utamakan komponen Astro statis, TypeScript ketat, HTML semantik, dan JavaScript klien secukupnya.
- Seluruh jenis halaman memakai `src/components/SharedHero.astro` dan kontrak di `docs/hero-bersama.md`. Pertahankan tinggi minimum, lebar konten, dan bentuk blok `hero` yang sama; jangan membuat hero khusus per koleksi tanpa keputusan desain baru.
- Gunakan `LayoutContainer.astro` dengan ukuran `wide` (1360px), `standard` (1200px), atau `reading` (760px). Halaman ber-aside memakai `ContentWithAside.astro`; nilai ukuran berasal dari `src/styles/layout.css`, bukan angka baru per halaman.
- Navigasi utama memakai `SiteNavigation.astro` dan pola di `docs/navigasi-bawah.md`: lima tujuan dari `pages/*.yml`, satu urutan/menu untuk desktop dan dock ponsel, penanda aktif, serta ruang aman bawah layar.
- Footer memakai `SiteFooter.astro` dan pola di `docs/footer-dinamis.md`. Kalimat “{perusahaan} melayani jasa {judul layanan}” harus mengambil judul dan URL dari entri `services` terbit. Kirim ID layanan halaman atau relasi dari YAML; jangan menyalin judul layanan sebagai teks bebas di layout/footer.
- Pisahkan konten, validasi, query/relasi, routing, komponen, dan layout. Komponen merender data; jangan membuat sumber kedua untuk teks editorial di `.astro`.
- Ikuti alur `docs/yaml-ke-props.md`: seluruh teks, label, identitas, tautan, dan urutan konten berasal dari `.yml`, disiapkan oleh loader/helper, lalu dikirim sebagai props. Komponen `.astro` tidak membaca koleksi atau menyimpan copy editorial; CSS, kelas semantik, ikon, dan markup tetap menjadi tanggung jawab komponen.
- Simpan identitas, kontak, label navigasi/footer, dan teks UI bersama di `src/content/site.yml`; `src/site.mjs` hanya membaca serta memvalidasinya. Jangan menyalin nilainya ke `.astro` atau setiap halaman.
- Identitas terverifikasi dalam YAML adalah `PT. Pei Sinergi Indonesia`, telepon/WhatsApp `+62 811-8339-6807`. Lihat `docs/identitas-organisasi.md`; jangan mengarang domain, email, alamat, logo, atau jam layanan.

## Kontrak konten `.yml`

- Konten halaman publik berada di `src/content/{pages,services,trainings,schedules,articles}/` dan teks bersama berada di `src/content/site.yml`, semuanya sebagai dokumen `.yml` utuh. Jangan membuat konten `.md`, body Markdown, HTML, atau pembatas frontmatter `---` di dalam file tersebut.
- `src/content/pages/home.yml` adalah sumber seluruh teks, urutan blok, tautan, dan metadata beranda. Halaman umum lain juga memakai `.yml`.
- Setiap halaman yang muncul di menu utama tetap merupakan entri `pages/*.yml` lengkap, termasuk `home.yml`; `pubDate` dan `updatedDate` wajib ada dan mengikuti format UTC yang sama dengan koleksi lain.
- Template `_template.yml` hanya contoh draft. Saat membuat koleksi Astro, kecualikan file berawalan `_` dari loader. Semua rute, daftar, sitemap, dan JSON-LD harus mengabaikan `draft: true`.
- Definisikan skema Zod terpisah untuk lima koleksi di `src/content.config.ts`. Validasi bentuk blok berdasarkan `type`; hindari `passthrough`, `record(unknown)`, atau field bebas untuk konten terbit.
- Setiap blok tingkat halaman menyebut `type` dan `component`. Validasi pasangannya memakai daftar di `src/content/block-components.ts`; lihat `docs/pemilihan-komponen-yml.md`. Komponen yang tidak dikenal harus gagal saat validasi/render, bukan diabaikan.
- Pertahankan kelas semantik stabil pada tingkat halaman, section, card, dan bagian dalam card; ikuti `docs/kelas-semantik.md` serta gunakan `PageShell.astro`, `SectionShell.astro`, dan `ContentCard.astro` saat membangun route. `blocks[].id` string menjadi atribut `id` section dan unik dalam satu halaman. Kelas komponen ditentukan di Astro, tanpa field `class` bebas di YAML; item berulang memakai atribut `data-*` dengan ID konten.
- Gunakan satu `id` integer positif yang unik secara global di lima koleksi; `pages/home.yml` selalu `id: 1`. Template `_template.yml` memakai `id: null` dan wajib diberi ID baru saat disalin. `slug` menentukan bagian URL, sedangkan `path` menentukan URL kanonis. Jangan mengganti ID saat judul atau URL berubah. Relasi memakai ID numerik target yang telah diverifikasi, bukan tebakan dari judul/kategori. Jalankan `npm run check:ids`.
- `schedule` harus merujuk `trainingId` yang ada. Data program tetap di `trainings`; data satu batch, tanggal, tempat, dan pendaftaran tetap di `schedules`. Jangan menduplikasi fakta operasional jadwal ke artikel atau halaman program.
- Tanggal publikasi dan perubahan disimpan sebagai string UTC yang dikutip dengan format tepat `YYYY-MM-DDTHH:mm:ssZ` (tanpa milidetik). Untuk konten terbit, `updatedDate` tidak boleh lebih awal dari `pubDate`. Nilai tanggal draft yang masih placeholder tidak boleh dipakai sebagai bukti pembaruan faktual.
- Tulis isi sebagai teks polos dan `blocks` terstruktur. Satu H1 per halaman; lanjutkan H2/H3 tanpa melompati tingkat. Gunakan FAQ, HowTo, tabel, dan CTA hanya ketika materinya benar-benar ada.
- Aksi hero berasal dari `blocks[0].primaryAction`/`secondaryAction`; CTA bagian akhir berasal dari blok `type: cta`. Tautan `null` tidak boleh dirender sebagai tombol. Jangan menggandakan CTA yang sama sebagai field tingkat atas.
- Metadata `title`, `metaDescription`, intro, dan alt gambar harus spesifik serta tidak saling menyalin. Jangan memaksa panjang artikel, pengulangan kata kunci, atau blok dekoratif untuk SEO.
- Riset fakta teknis dan perubahan standar dari sumber otoritatif saat menulis atau memperbarui konten. Simpan sumber yang mendukung klaim sesuai field skema atau catatan riset; tulis ulang dengan bahasa sendiri.

## SEO dan aksesibilitas

- Bentuk judul dokumen sekali di layout/helper bersama dan gunakan hasil yang sama untuk `<title>`, `og:title`, dan `twitter:title`. Buat canonical, deskripsi, dan metadata sosial dari entri yang diterbitkan.
- Tentukan origin build melalui `scripts/site-url.mjs` dan `astro.config.mjs`; ikuti `docs/site-url.md`. URL dalam YAML tetap path relatif root. Untuk build lokal/produksi non-Vercel, isi `SITE_URL` eksplisit; jangan menaruh domain `.lan` atau placeholder sebagai fallback produksi.
- Host kanonik produksi akan memakai `www` setelah nama domain ditentukan. Set `SITE_URL=https://www.<domain>` untuk produksi dan siapkan redirect permanen dari host tanpa `www`; jangan menebak nama domain sekarang.
- JSON-LD harus mencerminkan konten yang terlihat dan fakta yang terverifikasi. Gunakan jenis yang sesuai (`Service`, `Course`, `Event`, `Article`, `BreadcrumbList`) hanya bila data memenuhi syarat. Jangan membuat harga, ketersediaan, atau lokasi untuk schema.
- Bentuk JSON-LD sebagai satu `@graph` berisi node sejajar dengan `@id` sendiri, mengikuti `docs/json-ld-graph.md` dan `src/lib/structured-data.mjs`. `WebPage.mainEntity` menunjuk node utama; jangan menaruh seluruh detail `Service`, `Course`, `Event`, atau `Article` sebagai properti `WebPage`.
- Sitemap dan daftar memakai hanya entri terbit. `lastmod` berasal dari `updatedDate` atau `pubDate`, bukan waktu build. Ikuti `docs/tanggal-dan-sitemap.md` dan gunakan `scripts/sitemap-lastmod.mjs` untuk semua koleksi YAML.
- Pastikan tautan, tombol, fokus keyboard, kontras, teks alternatif, dan tata letak layar kecil bisa digunakan. Bento harus tetap terbaca dan tidak membuat kolom implisit atau konten terpotong pada ponsel.
- Foto buatan atau ilustrasi tidak boleh digambarkan sebagai dokumentasi klien, staf, kelas, fasilitas, atau audit sungguhan. Alt menjelaskan isi visual yang berguna; gambar dekoratif memakai alt kosong.
- Efek teks mengikuti `docs/efek-teks.md`: teks penting tetap di HTML dan terbaca tanpa animasi; hormati `prefers-reduced-motion`; gunakan efek hanya bila membantu orientasi atau penekanan.

## Gambar dan kompresi

- Ikuti `docs/IMAGE-ASSET-PIPELINE.md`. Gunakan Sharp sebagai alat konversi utama yang dicatat sebagai dependensi proyek ketika pipeline diimplementasikan. CLI Sharp/Imagemin server boleh dipakai untuk eksperimen lokal, tetapi build tidak boleh bergantung pada instalasi global.
- Optimalkan foto/ilustrasi raster ke WebP sebelum disimpan di `public/images/`. Astro tidak mengoptimalkan gambar di `public/` secara otomatis. SVG tetap cocok untuk logo, ikon, dan diagram vektor yang aman; AVIF opsional bila hasilnya terbukti lebih baik.
- Siapkan keluaran sesuai peran gambar (hero, card, social, avatar); resize sebelum kompresi, pilih kualitas berdasarkan pemeriksaan visual dan ukuran file, dan jangan upscale sumber kecil.
- Simpan sumber asli di luar repo bila situs hanya membutuhkan hasil optimasi. Pertahankan nama/path keluaran yang stabil. Tulis ke file keluaran terpisah, periksa hasil, lalu ganti aset yang dipakai; jangan timpa sumber.
- Setelah menambah gambar, periksa keberadaan path YAML, dimensi, ukuran file, alt, serta tampilan desktop dan ponsel. Hero utama tidak di-lazy-load; gambar di bawah layar awal boleh lazy-load. Tetapkan dimensi/aspect ratio untuk mencegah layout bergeser.

## Validasi dan pelaporan

- Periksa YAML, kunci ganda, ID/slug unik, relasi, status draft, blok, tautan internal, path gambar, tanggal, dan heading sebelum menerbitkan konten.
- Setelah proyek Astro memiliki skrip, jalankan cek yang tersedia dan relevan (`check`, `test`, `build`) serta lihat hasil halaman yang berubah. Jangan mengklaim pengujian yang belum dijalankan.
- Periksa diff untuk perubahan tak terkait. Laporkan file yang berubah, hasil validasi, dan batasan yang masih ada.
