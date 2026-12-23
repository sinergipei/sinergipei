# Audit model konten proyek referensi

Tanggal: 22 Desember 2026

Tujuan: memilih bentuk data untuk situs **konsultan ISO** dengan koleksi `pages`, `services`, `trainings`, `schedules`, dan `articles`. Semua konten proyek baru menggunakan berkas `.yml` utuh; istilah “frontmatter” di bawah merujuk pada field editorial dari proyek referensi yang masih memakai `.md`.

## Hasil per koleksi

| Koleksi | Acuan utama | Alasan | Tambahan yang berguna |
| --- | --- | --- | --- |
| `pages` | `tnvcertification` | Metadata `title`, `intro`, `metaDescription`, gambar dengan `alt`, bahasa, pasangan terjemahan, serta blok `hero`, `listing`, `link-grid`, `content-section`, `faq`, `howto`, dan `cta`. Beranda dan indeks empat kelompok konten sudah dicontohkan. | Pola `HomePageRenderer.astro` Pusat Training untuk dispatch blok dari `home.yml`. |
| `services` | Model proyek sendiri untuk **jasa konsultansi ISO** | Field menjelaskan kebutuhan klien, ruang lingkup pendampingan, tahapan kerja, keluaran, audiens, relasi pelatihan/artikel, dan CTA konsultasi. | Ambil teknik pemodelan blok/relasi dari referensi; `process` dan FAQ dari Pusat Training/Adyutainfo boleh menjadi pola struktur. Konten layanan TNV tidak dipakai. |
| `trainings` | `pusattraining/pusattraining` | Detail program paling terstruktur: hero, ringkasan, materi, sasaran, galeri, FAQ, CTA, dan daftar jadwal, dengan validasi blok per `type`. | Hubungan eksplisit ke layanan serta metadata bahasa/terjemahan dari TNV; `definition`, `glossary`, dan `learningOutcomes` dari Adyutainfo bila kontennya tersedia. |
| `schedules` | `pusattraining/pusattraining` | Model acara paling lengkap: tanggal, zona waktu, status, batch, penyelenggara, relasi pelatihan, pendaftaran, moda, lokasi, penyelesaian, dan penayangan per situs. Ada validasi urutan tanggal. | `price`, `currency`, `quota`, dan `registrationStatus` dari TNV, hanya jika data resminya ada. Contoh Adyuta Academy menunjukkan blok editorial jadwal, tetapi validasinya lebih longgar. |
| `articles` | Adyutainfo untuk metadata editorial; TNV untuk teknik blok bertipe | Artikel proyek ini membahas penerapan dan perbaikan sistem manajemen. Struktur blok, kategori, relasi, gambar, dan metadata dapat dipelajari dari referensi. | `author`, `tags`, `excerpt`, dan `relatedTerms` dari Adyutainfo; isi artikel TNV tidak disalin. |

**Kesimpulan:** tidak ada satu proyek yang menjadi acuan bisnis situs ini. TNV adalah situs sertifikasi ISO; kontribusinya hanya pola teknis halaman, blok, layout, validasi, dan SEO. Model layanan konsultansi dirancang khusus untuk proyek ini. Pusat Training menjadi acuan struktur program pelatihan dan jadwal. Adyutainfo memberi pengayaan editorial; Adyuta Academy memberi contoh konten jadwal yang kaya, tetapi sejumlah objek bersifat `passthrough` sehingga tidak semuanya tervalidasi secara rinci.

## Peran Adyutainfo dan Adyuta Academy

| Koleksi | Adyutainfo | Adyuta Academy | Yang dipakai untuk Konsultan ISO |
| --- | --- | --- | --- |
| `pages` | `pageSlug`, `path`, `menuLabel`, `menuOrder`, `contentBlocks`; cocok untuk navigasi yang dikendalikan konten. | `pageType` dan `blocks`, tetapi skema blok halaman berupa record bebas. | Ambil `menuLabel`/`menuOrder` bila menu akan diurutkan dari YAML; blok halaman tetap bertipe ketat. |
| `services` | Field editorial lengkap, FAQ dan tag; contoh layanan jelas membedakan pendampingan dari keputusan instansi. | Hero, sections, blocks, dan `parentSlug` untuk layanan bertingkat, tetapi sejumlah objek belum dikunci skemanya. | Ambil FAQ, tag, serta pola penjelasan ruang lingkup; `parentSlug` bila ada hierarki layanan ISO. |
| `trainings` | Paling kuat untuk kualitas isi program: `definition`, `glossary`, `audience`, `learningOutcomes`, `learningScope`, `prerequisites`, FAQ, `reviewedAt`, dan `contentStatus`. | Blok tampilan program paling rinci, meliputi ringkasan, materi, FAQ, CTA, dan daftar jadwal. | Gabungkan field pembelajaran Adyutainfo dengan blok bertipe yang cocok dari Pusat Training/Adyuta Academy. |
| `schedules` | `participantRequirements`, `howTo`, FAQ, CTA, dan blok editorial; field operasional pendaftaran/lokasi relatif sederhana. | Model batch kaya: `publisherId`, `batchNo`, `status`, `registration`, `delivery`, `venue`, `completion`, `sites`; validasi tanggal kuat. Beberapa objek dalam skema masih `openRecord`. | Ambil detail operasional dan validasi tanggal, lalu definisikan subskema ketat untuk field yang dipakai. |
| `articles` | Metadata editorial paling kaya: `author`, `excerpt`, `tags`, `relatedTerms`, `featured`, relasi training, serta blok isi yang memiliki jenis jelas. | Relasi ke training, service, dan artikel lain; `definedTerm` dan galeri gambar, tetapi blok isi berupa record bebas. | Ambil metadata editorial Adyutainfo dan relasi eksplisit Adyuta Academy; validasi isi mengikuti blok bertipe. |

Untuk artikel dan pelatihan, Adyutainfo merupakan acuan **kedalaman metadata editorial**. TNV dapat dipelajari untuk struktur teknis blok tanpa membawa isi atau penawaran bisnisnya. Adyuta Academy berguna untuk **komposisi visual program dan detail jadwal**, tetapi `passthrough`/`openRecord` perlu diganti dengan skema yang lebih tegas pada proyek baru.

## Bentuk proyek baru

```text
src/content/
  pages/home.yml
  pages/services.yml
  pages/trainings.yml
  pages/schedules.yml
  pages/articles.yml
  services/<slug>.yml
  trainings/<slug>.yml
  schedules/<slug>.yml
  articles/<slug>.yml
```

- Setiap entri berisi metadata inti, hubungan eksplisit antarentri, dan `blocks` berurutan untuk isi halaman.
- Skema `src/content.config.ts` kelak memakai glob YAML yang mengecualikan `_template.yml` per koleksi dan validasi Zod. `home.yml` dimuat sebagai entri `pages` dengan `data.id: 1`; ID loader Astro yang berasal dari nama file tetap berbeda dari ID numerik konten.
- `id` stabil dipakai sebagai identitas entri; `slug` atau path dipakai untuk URL. Nilai yang sama tidak perlu diulang tanpa alasan, misalnya `trainingSlug` dan `slug` jika keduanya identik.
- `lang` dan `translationKey` dipertahankan sebagai opsi bila situs memang akan multibahasa; jangan membuat terjemahan semu.
- Field jadwal seperti harga, kapasitas, lokasi, dan status pendaftaran hanya ditampilkan jika datanya terverifikasi.
- Semua konten publik dan CTA membahas **konsultansi ISO**. Layanan, artikel, dan penawaran sertifikasi TNV tidak dipindahkan ke situs ini.

## Pemeriksaan sumber

- TNV (referensi teknis saja): `../tnvcertification/src/content.config.ts`, `src/content/pages/0020-halaman-home.md`, `src/components/SiteFooter.astro`, `src/components/MainMenuHero.astro`.
- Pusat Training: `../pusattraining/pusattraining/src/content.config.ts`, `src/content/pages/home.md`, `src/content/trainings/training-audit-internal-iso-9001.md`, `src/blocks/home/HomePageRenderer.astro`.
- Adyutainfo: `../adyutainfo/src/content.config.ts`, `src/content/trainings/calon-ahli-k3-umum.md`, `src/content/articles/memilih-pelatihan-k3.md`.
- Adyuta Academy: `../adyuta-academy/src/content.config.ts`, `src/content/schedules/246-2027-09-06-petugas-damkar-kelas-d.md`.
