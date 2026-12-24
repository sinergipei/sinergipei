# Desain: Komponen FAQ per Varian (Pola B)

- Tanggal: 24 Desember 2026
- Proyek: PEI Sinergi (repo `sinergipei`)
- Status: Disetujui oleh penanggung jawab (pemilihan Pola B)
- Lokasi implementasi: `src/components/`, `src/styles/faq.css`, `src/components/BlockRenderer.astro`, `src/content.config.ts`, `src/content/block-components.ts`, `src/content/services/*.yml`

## Niat dan latar belakang

Blok FAQ sebelumnya memakai satu komponen `faq-accordion` dengan field `variant` (enum) dan — pada penerapan awal — data FAQ ditulis di dalam blok (`block.faq.items`). Dua masalah:
1. Data duplikat: frontmatter `faq:` (kini satu-satunya sumber render dan JSON-LD) vs `block.items` yang vestigial. Sudah diperbaiki (hapus `block.items`; frontmatter adalah satu-satunya sumber).
2. "Varian" hanya berupa gaya CSS inline di dalam `BlockRenderer.astro`, bukan komponen tersendiri, sehingga tidak bisa dipilih sebagai komponen murni lewat field `component:`.

Arah yang dipilih (Pola B): **setiap varian tampilan FAQ menjadi komponen Astro tersendiri**, dipilih dari frontmatter melalui `block.component:`. Data item tetap dari frontmatter `faq:` (prop `faqItems`).

## Tujuan

- Enam komponen varian FAQ yang bisa dipilih lewat `component:` di frontmatter blok `type: faq`.
- Data FAQ tetap satu sumber: frontmatter `faq:`.
- Perilaku visual sama dengan implementasi saat ini (memindahkan CSS, bukan mendesain ulang).
- Validasi komponen via registry `src/content/block-components.ts` dan schema Zod `faqBlock`.

## Non-goals

- Tidak menambah/mengurangi jumlah varian (tetap 6: klasik, numbered, split, cards, featured, minimal).
- Tidak mengubah data frontmatter `faq:` mana pun.
- Tidak mengubah JSON-LD FAQPage (sudah memakai `page.faq` — tidak perlu diubah).
- Tidak menyentuh koleksi lain selain `services`.

## Kendala / arsitektur yang diikuti

- AGENTS repo `sinergipei`: konten memilih `type` + `component`; pasangan tervalidasi oleh `isAllowedBlockComponent` (registry `block-components.ts`).
- Kelas semantik stabil: pembungkus section `page-section--faq` (dari `SectionShell`), daftar `faq-list` + modifikator `faq-list--{token}`.
- CSS komponen didefinisikan di Astro atau file CSS proyek; tanpa field class bebas di YAML.
- `blocks[].id` tetap menjadi atribut `id` section — tidak berubah.

## Pendekatan yang dipertimbangkan

- **A — Satu blok + field `variant` enum**: perubahan paling kecil, tapi "varian" tetap 6 gaya inline pada satu komponen; tidak komponen murni. **Ditolak** (pengguna memilih B).
- **B — Komponen terpisah per varian**: 6 komponen + komponen bersama `FaqList`, CSS dipindah ke `src/styles/faq.css`, seleksi via `component:`. **Dipilih.**
- (C — satu komponen dinamis dengan prop `variant` turunan nama komponen: menengah. Dibuang demi konsistensi dengan pola repo yang eksplisit per komponen.)

## Rancangan implementasi

1. **Komponen baru** (`src/components/`):
   - `FaqList.astro` — terima `items` + `variant` (token), render `<details class="faq-list faq-list--{variant}">`; mengimpor `src/styles/faq.css`.
   - `FaqAccordion.astro` (klasik), `FaqAccordionNumbered.astro`, `FaqAccordionSplit.astro`, `FaqAccordionCards.astro`, `FaqAccordionFeatured.astro`, `FaqAccordionMinimal.astro` — masing-masing render `<div class="block-faq">` + judul `<h2 id>` (bila ada) + `<FaqList ...>`.
2. **`src/styles/faq.css`** — pindahkan seluruh CSS varian `.faq-list*` dari `<style>` scoped `BlockRenderer.astro`, tanpa scoping komponen (nama kelas tetap spesifik).
3. **`src/components/BlockRenderer.astro`**:
   - Tambah import 6 komponen varian.
   - Cabang `block.type === 'faq'` memilih komponen berdasarkan `block.component` (pola kondisional eksplisit, konsisten dengan cabang lain).
   - Hapus blok CSS varian FAQ dari `<style>`-nya.
4. **`src/content.config.ts`** — `faqBlock`:
   `component: z.enum(['faq-accordion','faq-accordion-numbered','faq-accordion-split','faq-accordion-cards','faq-accordion-featured','faq-accordion-minimal'])`; hapus `variant` dan `items`.
5. **`src/content/block-components.ts`** — `faq: [ keenam nama komponen ]`.
6. **Konten 15 layanan** — ganti `component: faq-accordion` → `faq-accordion-<varian>` sesuai varian saat ini; hapus baris `variant:`. Mapping:
   - API Q1&Q2 → split; HACCP → numbered; IATF 16949 → cards; ISO 13485 → minimal; ISO 14001 → featured; ISO 17025 → split; ISO 21001 → numbered; ISO 22000 → cards; ISO 27001 → featured; ISO 28000 → minimal; ISO 37001 → split; ISO 45001 → numbered; ISO 55001 → cards; ISO 9001 → minimal; SMK3 PP 50/2012 → split.
   - Template `_template.yml` koleksi services/articles/trainings/schedules: biarkan `faq-accordion` (klasik) tanpa baris `variant` sebagai teladan pola baru.
7. **Docs** — desain ini di `docs/superpowers/specs/2026-12-24-faq-variant-components-design.md`; perbarui daftar komponen FAQ di `docs/pemilihan-komponen-yml.md`.

## Verifikasi

- `npm run build` lulus (20 halaman; frontmatter, tanggal, hierarki layanan, typecheck, astro build, SEO, alt, konten terbit).
- `npm test` lulus (21).
- FAQ tampil == JSON-LD di seluruh halaman layanan (script pembanding).
- Tiap halaman memakai class `faq-list--{token}` sesuai komponen yang dipilih.

## Yang diputuskan (call penulis)

- Token varian diturunkan dari nama komponen (`faq-accordion-numbered` → `numbered`, `faq-accordion` → `default`).
- CSS dipindah utuh (bukan ditulis ulang) agar tampilan tidak berubah.
- `FaqList.astro` mengimpor `faq.css` sehingga komponen self-contained.
- Template memakai `faq-accordion` klasik.
