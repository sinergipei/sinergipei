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
- `benefitsBlock`: hapus `variant` (tetap `component: benefit-cards` literal).
- `scopeBlock`: hapus `variant` (tetap `component: scope-cards`).
- `problemsBlock`: hapus `variant` (tetap `component: problem-section`; presentasi `split` default).
- `howtoBlock`: hapus `variant`; `component: z.enum(['numbered-steps', 'process-split'])` (presentasi `split` menjadi komponen `process-split`).
- Tipe lain sudah memakai `component` (bento, content-section, faq, cta, listing, linked-paragraph, summary, schedule-list) — tidak berubah, hanya renderer yang diseragamkan.

### Registry + renderer (`src/content/block-components.ts`, `src/components/BlockRenderer.astro`)
- Perluas `blockComponents` agar memuat SEMUA komponen yang ada (bento-*, content-section-*, benefit-cards, scope-cards, problem-section, numbered-steps, process-split, rich-paragraph, collection-listing, summary-grid, schedule-list, call-to-action, faq-*).
- `BlockRenderer`: satu registry `components` + `componentFor()` yang throw untuk nama tak dikenal; loop render menjadi `const Component = componentFor(block); <Component .../>` tanpa kondisi `block.type === 'x' && block.variant === 'y'`.
- Markup & CSS blok yang saat ini inline di BlockRenderer (bento-grid, editorial, linked-paragraph, benefits/scope/problems wrapper, listing, summary, schedule-list) dipindah ke komponen/berkas CSS masing-masing agar renderer murni dispatcher.

### Konten
- `src/content/pages/home.yml`: blok `howto` `variant: split` → `component: process-split`.
- `src/content/services/konsultan-*.yml`: blok `howto` tetap `component: numbered-steps` (hapus apa pun yang menulis variant; saat ini konten tidak menulis variant untuk 4 blok itu — verifikasi).

### Verifikasi
- Gate penuh `npm run check`, `npm test`, `SITE_URL=... npm run build` exit 0.
- Negatif check: `component: <nama-nyasar>` → build/astro sync GAGAL.
- Assert HTML `dist/`: keempat presentasi (benefit-cards, scope-cards, problem-section, numbered-steps, process-split, summary-grid, collection-listing) tetap ter-render; paritas FAQ tampil==JSON-LD tetap 15/15.
- Heading `id`/`-title`/`labelledby` tidak berubah.

## Task
- [ ] Task 1: schema + block-components + konten (hapus variant; howto enum).
- [ ] Task 2: BlockRenderer satu registry + ekstraksi komponen inline ke berkas sendiri.
- [ ] Task 3: verifikasi penuh + commit + docs.
