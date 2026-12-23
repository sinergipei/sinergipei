# Katalog Base Components PEI Sinergi

Status: base components dan varian awal (5/7)  
Branch: `main`

Dokumen ini mencatat base components yang mulai tersedia untuk halaman layanan. Varian yang tercatat di bawah merupakan varian awal dengan perbedaan komposisi/penekanan yang jelas; evaluasi pada halaman nyata tetap diperlukan sebelum menambah varian lain.

## 1. Benefit Cards

File: `src/components/BenefitCards.astro`

Tujuan: menyampaikan manfaat atau hasil yang dapat diperoleh organisasi dari pendampingan secara ringkas dan mudah dipindai.

Struktur visual:
- Grid kartu dengan siluet permukaan dan border.
- Penanda nomor sebagai aksen identitas keluarga.
- Eyebrow opsional, judul, deskripsi, dan detail opsional.
- Hover hanya memberi elevasi dan pergeseran ringan.

Props:
- `items: BenefitCardItem[]`
- `variant?: 'default' | 'accent' | 'compact' | 'featured'`
- `BenefitCardItem`: `eyebrow?`, `title`, `description`, `detail?`.

Varian:
- `Benefit Cards` (`default`): grid manfaat dasar.
- `Benefit Cards Accent` (`accent`): aksen border atas.
- `Benefit Cards Compact` (`compact`): kepadatan lebih ringkas.
- `Benefit Cards Featured` (`featured`): item pertama mendapat penekanan kontras dan span lebih lebar.

Batas penggunaan:
- Satu kartu menyampaikan satu manfaat.
- Jangan gunakan untuk langkah berurutan, navigasi ke konten lain, atau kategori cakupan.
- Jangan mengubah kartu manfaat menjadi listing ContentCard.

## 2. Scope Cards

File: `src/components/ScopeCards.astro`

Tujuan: menjelaskan area/cakupan pendampingan yang dikelompokkan secara terstruktur.

Struktur visual:
- Susunan editorial dua kolom pada layar lebar.
- Nomor berbentuk lingkaran dan rail vertikal.
- Garis pembatas antar-entri.
- Kategori, judul, deskripsi, dan daftar poin opsional.

Props:
- `items: ScopeCardItem[]`
- `variant?: 'default' | 'compact' | 'featured'`
- `ScopeCardItem`: `category?`, `title`, `description`, `points?`.

Varian:
- `Scope Cards` (`default`): dua kolom editorial.
- `Scope Cards Compact` (`compact`): tiga kolom pada layar lebar dengan kepadatan lebih rapat.
- `Scope Cards Featured` (`featured`): entri pertama diberi penekanan latar dan border.

Batas penggunaan:
- Dipakai untuk kelompok ruang lingkup atau area kerja.
- Bukan untuk menampilkan manfaat dan bukan untuk menunjukkan urutan proses.

## 3. Problem Section

File: `src/components/ProblemSection.astro`

Tujuan: membantu pengunjung mengenali tantangan yang relevan dengan kebutuhan sistem manajemen.

Struktur visual:
- Komposisi split antara pengantar dan daftar masalah.
- Penanda peringatan sederhana.
- Daftar editorial dengan nomor dan divider, bukan grid kartu.

Props:
- `intro?: string | null`
- `items: ProblemItem[]`
- `variant?: 'split' | 'stacked'`
- `ProblemItem`: `title`, `description`.

Varian:
- `Problem Section Split` (`split`): pengantar dan daftar berdampingan.
- `Problem Section Stacked` (`stacked`): pengantar berada di atas daftar.

Batas penggunaan:
- Gunakan untuk masalah/tantangan yang faktual dan relevan.
- Hindari klaim menakut-nakuti atau menyiratkan risiko yang tidak didukung.

## 4. Process Steps

File: `src/components/ProcessSteps.astro`

Tujuan: menampilkan urutan tahapan kerja atau pendampingan.

Struktur visual:
- Daftar semantik `ol`.
- Penanda nomor dan garis aksen atas.
- Desain timeline/grid yang berbeda dari Benefit Cards dan Scope Cards.

Props:
- `steps: ProcessStepItem[]`
- `variant?: 'grid' | 'vertical'`
- `ProcessStepItem`: `title`, `description?`.

Varian:
- `Process Steps` (`grid`): tahapan dalam grid.
- `Process Steps Vertical` (`vertical`): timeline vertikal.

Integrasi:
- `BlockRenderer.astro` untuk blok `howto` sekarang menggunakan `ProcessSteps`.
- Kontrak YAML yang sudah ada tetap dipertahankan.

## 5. Prinsip bersama

- Komponen menerima data melalui props; teks editorial tidak ditanam sebagai copy halaman di dalam komponen.
- Token global dipakai untuk warna, radius, spacing, border, elevation, dan motion.
- Keluarga dibedakan melalui struktur dan komposisi, bukan hanya warna.
- Setiap keluarga harus tetap terbaca tanpa animasi.
- Layout responsif dan reduced-motion harus dipertahankan.
- Jangan menambah varian sebelum kebutuhan dan perbedaannya jelas.

## 6. Status

| Komponen | Base tersedia | Terhubung ke renderer | Variants |
|---|---:|---:|---|
| Benefit Cards | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Default, Accent, Compact, Featured |
| Scope Cards | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Default, Compact, Featured |
| Problem Section | Ya | Belum; menunggu kontrak blok/kebutuhan konten | Split, Stacked |
| Process Steps | Ya | Ya, untuk blok `howto` | Grid, Vertical |
| CTA | Ya | Ya, untuk CTA inline dan field frontmatter halaman layanan | Primary, Split, Compact |
| Rich Paragraph | Ya | Ya, untuk blok `paragraph` dan item paragraf editorial | Teks biasa dan segmen tautan |

Base components sudah dibuat, tetapi belum seluruhnya divalidasi melalui build lokal dalam sesi ini. Pemilik repository menyampaikan bahwa build lokal sebelumnya lulus; setelah perubahan komponen ini, build/check perlu dijalankan kembali untuk memverifikasi integrasi terbaru.


## 7. CTA

File: `src/components/CTA.astro`

Tujuan: menyediakan satu keluarga ajakan tindakan yang dapat digunakan sebagai CTA inline maupun CTA global halaman.

Sumber data:
- CTA inline: blok `type: cta`, `component: call-to-action`; field `action` dipetakan ke `primaryAction`.
- CTA global: field tingkat halaman `cta` pada frontmatter/YAML. Ditampilkan setelah seluruh blok konten dan sebelum footer jika tersedia dan tidak dinonaktifkan.

Varian: `primary`, `split`, `compact`. Kedua mode memakai komponen yang sama.

## 8. Rich Paragraph

File: `src/components/RichParagraph.astro`

Tujuan: merender paragraf editorial dengan teks biasa maupun segmen tautan internal/eksternal.

Kontrak:
- Format lama `text` tetap didukung.
- Format baru memakai `segments`, berupa array objek `text` dan `href?`.
- Path internal harus absolut dari root (contoh `/services/konsultan-iso-9001/`); URL eksternal dibatasi ke `https://`, `mailto:`, atau `tel:`.
- Teks link berasal dari segmen yang sama dengan href; tidak menggunakan pencocokan string yang rawan salah sasaran.

## 9. Hero Variants

Hero variants tersedia sebagai file terpisah:
- `src/components/SplitHero.astro` — komposisi dua kolom dengan copy dan media berdampingan.
- `src/components/EditorialHero.astro` — pendekatan editorial dengan tipografi besar, masthead, dan media vertikal.
- `src/components/VisualHero.astro` — bidang gelap dengan visual dominan dan label grafis.
- `src/components/hero/HeroMedia.astro` — slot media bersama dengan fallback abstrak CSS jika gambar kosong atau gagal dimuat.

`image` tetap opsional dan menerima `null`. Slot media mempertahankan rasio dan ruang visual ketika gambar belum tersedia; kegagalan pemuatan gambar menyembunyikan elemen gambar dan menampilkan fallback. Pemilihan komposisi dilakukan melalui `component` pada blok `hero` YAML. `SharedHero.astro` tetap tersedia untuk kompatibilitas halaman lama.

## 10. SplitHero Environmental

File: `src/components/SplitHero.astro`

Modifier `visualVariant: environmental` memberi SplitHero bahasa visual khusus untuk konten Sistem Manajemen Lingkungan:
- Latar lembut bernuansa lingkungan yang tetap memakai identitas warna merek.
- Media dengan siluet asimetris.
- Fallback CSS memakai kontur berlapis, node, dan pola alur untuk merepresentasikan hubungan aspek, dampak, dan pengendalian.
- Tidak memerlukan gambar; `image: null` tetap menghasilkan ruang media dan fallback yang utuh.
- Gambar aktual dapat menggantikan fallback tanpa mengubah struktur layout.

Contoh pemakaian:

```yaml
- type: hero
  component: split-hero
  id: hero-konsultan-iso-14001
  visualVariant: environmental
  title: "Konsultan ISO 14001"
  description: "Deskripsi layanan..."
  image: null
```

Skema Zod membatasi modifier environmental hanya untuk `split-hero`. Tanpa `visualVariant`, tampilan SplitHero yang sudah ada—termasuk Hero ISO 9001—tidak berubah.
