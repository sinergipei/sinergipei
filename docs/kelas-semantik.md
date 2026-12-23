# Kelas semantik sebagai alamat perubahan

Setiap komponen dan bagian visual yang bermakna harus mempunyai kelas CSS stabil. Kelas itu berfungsi sebagai alamat saat membahas perubahan desain, styling, aksesibilitas, dan pengujian. Gunakan nama berdasarkan peran, bukan tampilan sementara: `site-footer__services`, bukan `kolom-hijau` atau `mt-8` sebagai satu-satunya pengenal.

Konvensi komponen: akar memakai nama komponen (`site-page`, `page-section`, `content-card`, `shared-hero`, `site-footer`, `site-navigation`, `layout-container`, `content-with-aside`); bagian dalam memakai `komponen__bagian`; variasi tetap memakai `komponen__bagian--variasi`. Kelas Tailwind boleh ditambahkan untuk styling, tetapi tidak menggantikan kelas semantik. Jangan mengganti nama kelas semantik yang sudah dipakai tanpa memperbarui dokumentasi dan pemanggilnya.

`blocks[].id` dalam YAML adalah string stabil untuk atribut HTML `id` pada section, misalnya `id: layanan-utama` menjadi `<section id="layanan-utama" class="bento-grid">`. ID blok unik dalam satu halaman dan cocok untuk anchor. Kelas komponen berasal dari renderer Astro, tidak perlu properti `class` pada YAML. ID numerik tingkat entri (`id: 1`) tetap identitas konten dan berbeda dari ID section.

Komponen yang sudah ada:

| Target yang bisa disebut | Pengenal |
| --- | --- |
| Seluruh halaman layanan | `.site-page--service` |
| Satu halaman berdasarkan ID konten | `.site-page[data-entry-id="<id>"]` |
| Section bento/listing/CTA | `.page-section--bento`, `.page-section--listing`, `.page-section--cta` |
| Section dari blok YAML tertentu | `.page-section[data-block-id="<blocks[].id>"]` atau `#<blocks[].id>` |
| Hero seluruh halaman | `.shared-hero`, `#<blocks[].id>` |
| Teks, gambar, tombol hero | `.shared-hero__copy`, `.shared-hero__image`, `.shared-hero__actions` |
| Footer dan kalimat layanan | `.site-footer`, `.site-footer__service-claim` |
| Daftar layanan/footer | `.site-footer__services`, `[data-service-id="<id>"]` |
| Daftar halaman/footer | `.site-footer__pages`, `[data-page-id="<id>"]` |
| Kontak/footer | `.site-footer__contact` |
| Navigasi dan tujuan tertentu | `.site-navigation`, `[data-nav-key="services"]` |
| Konten utama dan aside | `.content-with-aside__main`, `.content-with-aside__aside` |
| Lebar layout | `.layout-container[data-size="wide"]` (atau `standard`, `reading`) |
| Card layanan tertentu | `.content-card--service[data-entry-id="<id>"]` |
| Gambar, isi, judul card | `.content-card__media`, `.content-card__body`, `.content-card__title` |
| Ringkasan, metadata, aksi card | `.content-card__description`, `.content-card__meta`, `.content-card__action` |

`PageShell.astro` menempatkan kelas tingkat halaman pada `<main>`. `SectionShell.astro` menempatkan kelas dan `blocks[].id` pada `<section>`. `ContentCard.astro` menempatkan kelas pada `<article>` dan di dalam card: tautan, gambar, isi, label, judul, ringkasan, footer, metadata, dan aksi. Komponen blok khusus boleh mempunyai kelas akarnya sendiri selain kelas section bersama.

Kelas semantik tidak harus ada pada setiap elemen HTML kecil. Berikan pengenal pada section, wilayah navigasi, kartu/listing, CTA, kontrol, dan subbagian yang mungkin perlu diubah atau dirujuk secara terpisah. Untuk item konten berulang, gunakan atribut `data-*` berisi ID konten yang stabil, bukan nama kelas baru untuk tiap item. Komponen page, section, dan card sudah tersedia, tetapi belum dirangkai ke route karena `src/pages` belum dibuat.
