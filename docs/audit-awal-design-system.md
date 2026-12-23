# Audit Awal Design System dan Komponen UI

Tanggal audit: 23 Desember 2026  
Repository: `sinergipei/sinergipei`  
Branch yang diperiksa: `main`

## Ringkasan

Repository sudah memiliki fondasi Astro, Tailwind CSS 4, Material 3, layout bersama, hero bersama, kartu konten, renderer blok, dan beberapa token visual. Karena itu, pekerjaan berikutnya bukan membangun seluruh sistem dari nol. Prioritasnya adalah merapikan arsitektur komponen yang sudah ada, memisahkan keluarga komponen yang saat ini masih digabung dalam renderer, lalu menambah keluarga/varian hanya berdasarkan kebutuhan halaman layanan.

Belum ditemukan implementasi khusus bernama Benefit Cards. Saat ini kartu bento, kartu listing, dan langkah proses memiliki markup serta gaya masing-masing di `BlockRenderer.astro`, tetapi belum seluruhnya dipecah menjadi keluarga komponen mandiri yang terdokumentasi.

## 1. Hasil audit repository dan teknologi

### 1.1 Stack

| Area | Temuan |
|---|---|
| Framework | Astro 7.5.3 |
| Styling | Tailwind CSS 4.3.5 melalui `@tailwindcss/vite` |
| Komponen visual | `tailwind-material-3` 4.0.0 |
| Bahasa | JavaScript ESM dan TypeScript |
| Konten | Astro Content Collections dengan YAML dan validasi Zod |
| Optimasi gambar | Sharp tersedia sebagai devDependency |
| Sitemap | `@astrojs/sitemap` |
| Script validasi | `npm run check`, `npm run build`, `npm run test` |

Sumber konfigurasi: `package.json`, `astro.config.mjs`, `src/content.config.ts`, dan `AGENTS.md`.

### 1.2 Struktur utama

- `src/components/`: komponen antarmuka.
- `src/layouts/`: layout halaman.
- `src/pages/`: route Astro, termasuk indeks dan detail layanan.
- `src/content/`: sumber konten YAML.
- `src/styles/`: CSS global, layout, dan navigasi.
- `src/lib/`: helper data, listing, footer, dan structured data.
- `public/design/`: aset desain publik.
- `docs/`: pedoman arsitektur, konten, visual, SEO, dan proses.

### 1.3 Batas implementasi yang harus dijaga

- Komponen Astro merender data dari props; copy editorial dan urutan blok berasal dari YAML.
- Pasangan `type` + `component` ditetapkan di `src/content/block-components.ts` dan divalidasi di `src/content.config.ts`.
- Gunakan `PageShell`, `SectionShell`, dan `LayoutContainer` untuk struktur semantik dan lebar.
- Gunakan satu `SharedHero` untuk seluruh jenis halaman.
- Identitas bisnis tetap sebagai konsultan/pendamping sistem manajemen, bukan lembaga sertifikasi.
- Jangan mengubah koleksi konten, route, atau metadata SEO sebagai efek samping pekerjaan komponen.

## 2. Inventaris komponen existing

| File/keluarga | Kondisi saat audit | Arah tindak lanjut |
|---|---|---|
| `BaseLayout.astro` | Layout dasar tersedia | Pertahankan; audit hanya bila diperlukan oleh integrasi komponen |
| `SiteNavigation.astro` | Navigasi bersama tersedia | Pertahankan |
| `SiteFooter.astro` | Footer bersama tersedia | Pertahankan |
| `LayoutContainer.astro` | Kontainer wide/standard/reading tersedia | Pertahankan dan gunakan konsisten |
| `PageShell.astro` | Pembungkus halaman semantik tersedia | Pertahankan |
| `SectionShell.astro` | Pembungkus section dan kelas semantik tersedia | Pertahankan; evaluasi dukungan jenis blok bila registry berkembang |
| `SharedHero.astro` | Hero bersama tersedia dengan aksi dan gambar | Pertahankan sebagai base Hero; varian hanya jika ada kebutuhan dan tetap menjaga kontrak tinggi/lebar |
| `ContentCard.astro` | Kartu untuk listing service/training/schedule/article tersedia | Pertahankan sebagai keluarga Content Card; jangan samakan dengan Benefit Cards |
| `BlockRenderer.astro` | Renderer monolitik menangani bento, listing, editorial, how-to, FAQ, summary, schedule list, dan CTA | Refactor bertahap menjadi komponen keluarga tersendiri; jangan mengubah kontrak YAML tanpa kebutuhan |
| `StructuredData.astro` | Komponen output structured data tersedia | Pertahankan |
| `ContentWithAside.astro` | Layout konten dan aside tersedia | Pertahankan |

### 2.1 Keluarga yang sudah memiliki markup/visual di renderer

| Keluarga konseptual | Nama/selector saat ini | Catatan |
|---|---|---|
| Bento Cards | `.bento-grid`, `.bento-grid__item` | Kartu dengan span dan tone; jangan otomatis dianggap sebagai Benefit Cards |
| Listing Cards | `.content-card` | Kartu navigasi konten; fungsi utamanya mengantar ke halaman detail |
| Editorial Section | `.block-editorial` | Penyajian paragraf editorial |
| Process Steps | `.howto-steps`, `.howto-steps__item` | Daftar berurutan; identitasnya harus berbeda dari kartu manfaat |
| FAQ Accordion | `.faq-list`, `.faq-list__item` | Memakai elemen native `details/summary` |
| Summary Grid | `.summary-grid`, `.summary-grid__item` | Label dan nilai ringkas |
| Schedule List | `.block-schedule-list` | Memakai ContentCard untuk item jadwal |
| CTA | `.block-cta` | Panel ajakan tindakan |

## 3. Inventaris token visual

Token telah tersedia di `src/styles/global.css` untuk:
- Warna merek oranye tua, oranye aksen, biru kontras, dan permukaan krem.
- Pemetaan warna semantik Material 3.
- Skala tipografi dasar.
- Spacing section, group, dan card.
- Durasi serta easing motion.
- Fokus keyboard dan reduced motion.

Token bersama tambahan untuk radius, border, elevation, grid gap, emphasis motion, ukuran kontrol, dan ikon telah ditambahkan pada tahap 3. Rincian lengkap ada di `docs/design-tokens.md`.

## 4. Temuan dan gap

1. Belum ada keluarga Benefit Cards khusus. Kartu bento dan ContentCard memiliki fungsi berbeda dan tidak boleh dipakai sebagai pengganti tanpa penyesuaian desain.
2. `BlockRenderer.astro` masih memuat banyak keluarga komponen beserta CSS-nya dalam satu file. Ini membuat pengembangan varian dan dokumentasi per keluarga kurang terisolasi.
3. `src/content/block-components.ts` dan skema Zod telah menetapkan daftar blok, tetapi implementasi visual masih terpusat. Registry dan renderer harus tetap sinkron jika pemecahan komponen dilakukan.
4. Varian visual belum memiliki sistem penamaan/kontrak yang diterapkan secara konsisten di semua keluarga.
5. Konten `src/content/services/` saat ini hanya berisi `_template.yml`; halaman layanan nyata belum tersedia untuk menguji komponen secara menyeluruh.
6. `src/content/pages/home.yml` masih draft dengan placeholder, sehingga bukan sumber konten final untuk penilaian visual.
7. Repository memiliki route indeks dan detail layanan. Validasi otomatis melalui GitHub Actions telah dijalankan pada commit `38b97f6`; rincian hasil CI dicatat pada bagian 10.
8. Acuan warna kini diselaraskan: oranye tua adalah primary, oranye cerah sebagai aksen, krem sebagai surface, dan biru sebagai warna kontras/fokus. `docs/urutan-membangun-tampilan.md` telah diperbaiki agar sesuai dengan `docs/palet-warna.md` dan token CSS aktif.

## 5. Keputusan kerja setelah audit

- Tidak membuat ulang BaseLayout, navigasi, footer, hero, layout container, atau ContentCard.
- Mempertahankan Hero bersama sebagai komponen utama lintas halaman.
- Memisahkan komponen blok dari `BlockRenderer.astro` secara bertahap, dimulai dari keluarga yang dibutuhkan layanan.
- Membuat Benefit Cards sebagai keluarga tersendiri, bukan turunan dari ContentCard atau Bento Cards.
- Process Steps, Scope Cards, Benefit Cards, Bento Cards, dan Listing Cards harus mempunyai siluet/komposisi yang dapat dibedakan.
- Varian memakai nama keluarga yang konsisten, misalnya `Benefit Cards Accent`, `Benefit Cards Numbered`, atau `Process Steps Vertical`.
- Perbedaan sederhana dikelola melalui props/tokens; varian khusus dibuat hanya jika komposisi, interaksi, atau tujuan komunikasinya berbeda secara bermakna.
- Data teks dan urutan item tetap berasal dari YAML; komponen hanya bertanggung jawab atas markup, kelas, styling, dan perilaku.

## 6. Status tahapan

Counter proyek: **7/7**

| Tahap | Status |
|---|---|
| 1/7 Audit repository dan teknologi | Selesai |
| 2/7 Pemetaan komponen existing dan kebutuhan | Selesai |
| 3/7 Penetapan design tokens dan identitas visual | Selesai |
| 4/7 Pembuatan base components | Selesai; pemeriksaan CI lulus |
| 5/7 Pembuatan component variants | Selesai; pemeriksaan CI lulus |
| 6/7 Implementasi halaman Konsultan ISO 9001 | Draft implementasi tersedia; menunggu review dan uji browser |
| 7/7 Pengujian, penyempurnaan, dokumentasi | Berjalan; CI lulus, review browser/responsif dan persetujuan konten masih menunggu |

### Batas audit

Audit ini bersumber dari file dan struktur repository pada branch `main`. Pemeriksaan otomatis sudah dijalankan oleh GitHub Actions; pemeriksaan visual browser, responsivitas, aksesibilitas secara manual, dan persetujuan konten masih memerlukan review.


## 7. Hasil tahap 4/7 — Base components

Base components berikut telah ditambahkan:
- `BenefitCards.astro`: grid manfaat dengan penanda nomor, eyebrow, judul, deskripsi, dan detail opsional.
- `ScopeCards.astro`: susunan editorial cakupan dengan rail nomor, kategori, deskripsi, dan poin.
- `ProblemSection.astro`: komposisi split pengantar dan daftar tantangan.
- `ProcessSteps.astro`: daftar tahapan semantik dengan penanda nomor.

Blok `howto` di `BlockRenderer.astro` telah diarahkan untuk menggunakan `ProcessSteps`; kontrak YAML lama tetap dipertahankan. Tiga keluarga lain telah tersedia sebagai komponen dasar tetapi belum dihubungkan ke registry/renderer karena tahap berikutnya perlu menetapkan kontrak data dan varian yang tepat.

Detail API, varian, dan batas penggunaan dicatat pada `docs/katalog-base-components.md`.


## 8. Hasil tahap 5/7 — Component variants

Varian awal ditambahkan melalui prop `variant` pada base component; nama lengkap keluarga tetap dipakai dalam dokumentasi:
- Benefit Cards: Default, Accent, Compact, Featured.
- Scope Cards: Default, Compact, Featured.
- Problem Section: Split, Stacked.
- Process Steps: Grid, Vertical.

Varian menjaga struktur dan identitas keluarga masing-masing. Perbedaan warna bukan satu-satunya pembeda: komposisi, kepadatan, penekanan, dan orientasi ikut membentuk perbedaan. Varian tambahan tidak dibuat sampai kebutuhan nyata ditemukan.

Build lokal setelah perubahan tahap 4 dan 5 belum dapat dijalankan dari sesi ini. Pemilik repository telah menyampaikan bahwa build lokal sebelumnya lulus, tetapi itu mendahului perubahan komponen terbaru dan bukan bukti validasi untuk commit ini.


## 9. Hasil tahap 6/7 — Halaman pilot Konsultan ISO 9001

- Halaman draft dibuat pada `src/content/services/konsultan-iso-9001.yml` dengan ID global 9001 dan slug `konsultan-iso-9001`.
- Edisi standar diperbarui ke ISO 9001:2026 (edisi keenam, terbit 16 September 2026). Riset dan sumber dicatat di `docs/riset-konsultan-iso-9001-2026.md`.
- Blok baru `benefits`, `scope`, dan `problems` telah didaftarkan pada registry, skema Zod, SectionShell, dan BlockRenderer.
- Halaman menggunakan Problem Section, Benefit Cards Featured, Scope Cards, Process Steps, FAQ, dan CTA.
- Route layanan mendukung preview draft hanya pada mode development, dengan `noindex` dan tanpa JSON-LD. Draft tetap dikecualikan dari build produksi.
- Status entri tetap `draft: true` dan `contentStatus: needs-review`; halaman belum dipublikasikan.

Tahap 6 dianggap selesai pada tingkat implementasi draft. Persetujuan isi, pemeriksaan render visual, validasi ID dan build setelah perubahan, serta keputusan publikasi masuk ke tahap 7.


## 10. Hasil tahap 7/7 — Validasi dan penyempurnaan

Review statis telah dilakukan terhadap registry, skema Zod, SectionShell, BlockRenderer, komponen, data layanan, dan perlakuan draft preview. Perbaikan kontras Benefit Cards Featured dan breakpoint Scope Cards Compact juga telah diterapkan.

Validasi otomatis CI telah lulus pada commit `38b97f671985c192384fcffe5a103cbbef809af5` (GitHub Actions run #3). Job `Validate, test, and build` berhasil menyelesaikan instalasi dependency, `npm run check` (termasuk `check:ids`, `astro sync`, dan TypeScript), `npm test`, serta `npm run build`. Workflow menetapkan `SITE_URL=http://konsultan-iso.lan` agar konfigurasi Astro memiliki origin pada runner CI.\n\nYang belum selesai adalah review visual di browser pada desktop/tablet/mobile, pemeriksaan interaksi dan aksesibilitas manual, serta persetujuan editorial sebelum draft dipublikasikan. Checklist rinci ada di `docs/validasi-pilot-konsultan-iso-9001.md`.
