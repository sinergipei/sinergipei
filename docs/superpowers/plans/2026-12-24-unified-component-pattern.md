# Rencana: satu pola pemanggilan komponen (pola FAQ) untuk semua blok

Tanggal: 24 Desember 2026
Status: keputusan pengguna — hanya ada satu pola pemanggilan komponen, yaitu pola FAQ (registry objek + `component:` dari frontmatter + throw untuk nama tak dikenal). Belum ada implementasi lain karena pola hanya baru ada di blok FAQ; sejak awal harus ditegaskan satu pola.

## Prinsip tunggal

1. `component:` di frontmatter memilih komponen Astro.
2. `BlockRenderer.astro` memakai **satu registry objek** untuk SEMUA blok: `const Component = components[block.component]`; komponen tak dikenal **throws** (bukan fallback).
3. Tidak ada pemilih presentasi lewat `type` atau `variant` — `variant` dihapus dari schema.
4. Setiap presentasi visual adalah komponen sendiri (seperti `FaqAccordion*`).

## Yang diubah

### Schema (`src/content.config.ts`)
- `benefitsBlock`: hapus `variant` (tetap `component: benefit-cards` literal; presentasi dikunci featured di komponen).
- `scopeBlock`: hapus `variant` (tetap `component: scope-cards`; presentasi dikunci default di komponen).
- `problemsBlock`: hapus `variant`; `component: z.enum(['problem-section', 'problem-section-split'])` — hasil scan data nyata: 14 layanan `problem-section` (stacked) + `konsultan-iso-9001` `problem-section-split` (split).
- `howtoBlock`: hapus `variant`; `component: z.enum(['numbered-steps', 'process-split'])` (presentasi `split` menjadi komponen `process-split`).
- Tipe lain sudah memakai `component` (bento, content-section, faq, cta, listing, linked-paragraph, summary, schedule-list) — tidak berubah, hanya renderer yang diseragamkan.

### Registry + renderer (`src/content/block-components.ts`, `src/components/BlockRenderer.astro`)
- Perluas `blockComponents` agar memuat SEMUA komponen yang ada (bento-*, content-section-*, benefit-cards, scope-cards, problem-section, numbered-steps, process-split, rich-paragraph, collection-listing, summary-grid, schedule-list, call-to-action, faq-*).
- `BlockRenderer`: satu registry `components` + `componentFor()` yang throw untuk nama tak dikenal; loop render menjadi `const Component = componentFor(block); <Component .../>` tanpa kondisi `block.type === 'x' && block.variant === 'y'`.
- Markup & CSS blok yang saat ini inline di BlockRenderer (bento-grid, editorial, linked-paragraph, benefits/scope/problems wrapper, listing, summary, schedule-list) dipindah ke komponen/berkas CSS masing-masing agar renderer murni dispatcher.

### Konten
- `src/content/pages/home.yml`: blok `howto` `variant: split` → `component: process-split`.
- `src/content/services/konsultan-*.yml`: hapus 60 baris `variant` blok (4 per file: problems/benefits/scope/howto); blok `howto` tetap `component: numbered-steps`; blok problems `konsultan-iso-9001` → `component: problem-section-split`. Baris `variant` ber-indentasi 2 di bawah `cta:` dipertahankan (CtaConfig page-level, di luar migrasi).

### Verifikasi
- Gate penuh `npm run check`, `npm test`, `SITE_URL=... npm run build` exit 0.
- Negatif check: `component: <nama-nyasar>` → astro sync GAGAL (exit 1).
- Assert HTML `dist/`: 14 halaman `problem-section--stacked` + iso-9001 split; `benefit-cards`, `scope-cards`, `process-steps--vertical` di semua layanan; beranda memuat bento-mosaic, consultant-intro, statement-band, process-split; paritas FAQ tampil==JSON-LD di 15 halaman layanan (jumlah item FAQ bervariasi 5–10 per halaman sesuai konten, selalu tampil==JSON-LD).
- Heading `id`/`-title`/`labelledby` tidak berubah.

## Task
- [x] Task 1: schema + block-components + konten (hapus variant; howto enum; problems 2 komponen).
- [x] Task 2: BlockRenderer satu registry + ekstraksi komponen inline ke berkas sendiri.
- [x] Task 3: verifikasi penuh + commit + docs.
