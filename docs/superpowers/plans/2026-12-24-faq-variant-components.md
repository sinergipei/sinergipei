# FAQ Varian Components (Pola B) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ubah blok FAQ dari satu komponen `faq-accordion` + field `variant` menjadi enam komponen varian terpisah yang dipilih lewat `component:` pada frontmatter, dengan data item tetap bersumber dari frontmatter `faq:`.

**Architecture:** Setiap varian tampilan FAQ menjadi komponen Astro tersendiri (`FaqAccordion*`), semuanya memakai komponen bersama `FaqList` dan stylesheet global `src/styles/faq.css` (dipindahkan dari `<style>` scoped `BlockRenderer.astro`). `BlockRenderer` mendispatch berdasarkan `block.component`; schema Zod (`faqBlock`) dan registry `block-components.ts` memvalidasi nama komponen. JSON-LD FAQPage tidak berubah (sudah memakai `page.faq`).

**Tech Stack:** Astro 7, TypeScript, Zod (`astro:content`), YAML konten, node:test.

**Spec:** `docs/superpowers/specs/2026-12-24-faq-variant-components-design.md`

## Global Constraints

- Gunakan npm saja; jangan pindah ke pnpm/yarn.
- `npm run build` wajib lulus sebelum tugas dianggap selesai (seluruh gate).
- Schema Zod memakai `z.strictObject`: perubahan schema dan konten harus bersamaan (tidak boleh ada field lama tersisa di konten).
- Tidak boleh mengubah `pubDate`/`updatedDate`/isi frontmatter `faq:` mana pun.
- `blocks[].id` kebab-case, menjadi atribut `id` section — pertahankan.
- Kelas komponen didefinisikan di Astro/CSS; tanpa field class bebas di YAML.
- Data FAQ satu-satunya sumber: frontmatter `faq:` (prop `faqItems`). Blok tidak menyimpan item.
- Nama komponen FAQ valid (identik di schema, registry, dan konten):
  `faq-accordion`, `faq-accordion-numbered`, `faq-accordion-split`, `faq-accordion-cards`, `faq-accordion-featured`, `faq-accordion-minimal`.
- Token varian CSS turunan nama komponen: `faq-accordion`→`default`, `faq-accordion-numbered`→`numbered`, `faq-accordion-split`→`split`, `faq-accordion-cards`→`cards`, `faq-accordion-featured`→`featured`, `faq-accordion-minimal`→`minimal`.

## Review Focus

Kelas masukan/kegagalan yang paling mungkin menggigit, diuji pada tugas yang memilikinya:

1. `component: faq-accordion-<nama-salah>` di YAML → `astro sync`/build **harus gagal** (enum Zod), bukan jatuh ke tampilan klasik tanpa peringatan.
2. Blok `type: faq` dengan frontmatter `faq:` kosong → **tidak merender daftar** dan tidak crash (guard `items.length`).
3. `component: faq-accordion` (klasik) tetap valid dan dirender dengan `faq-list--default`.
4. Paritas visual: tiap halaman tetap memakai kelas `faq-list--<token>` yang sesuai, dan seluruh CSS (termasuk `prefers-reduced-motion`) ikut pindah.
5. Anchoring/judul: `id` section, `id=<block.id>-title` pada h2, dan `labelledby` SectionShell tetap utuh.

---

### Task 1: Set komponen FAQ (additif, build tetap hijau)

**Files:**
- Create: `src/styles/faq.css`
- Create: `src/components/FaqList.astro`
- Create: `src/components/FaqAccordion.astro`
- Create: `src/components/FaqAccordionNumbered.astro`
- Create: `src/components/FaqAccordionSplit.astro`
- Create: `src/components/FaqAccordionCards.astro`
- Create: `src/components/FaqAccordionFeatured.astro`
- Create: `src/components/FaqAccordionMinimal.astro`

**Interfaces:**
- Consumes: (belum ada — file unused hingga Task 2)
- Produces:
  - `FaqList`: `Props { items: { question: string; answer: string }[]; variant: string }` — render `<div class:list={['faq-list', 'faq-list--' + variant]} data-faq-variant={variant}>` berisi satu `<details class="faq-list__item" data-faq-item={index+1}>` per item (`<summary class="faq-list__question"><span class="faq-list__question-text">`+`<span class="faq-list__toggle" aria-hidden="true">`+`</summary>`+`<p class="faq-list__answer">`). Guard: hanya render bila `items.length > 0`. Import `../styles/faq.css` di frontmatter.
  - 6 komponen varian: `Props { items: { question: string; answer: string }[]; title?: string; titleId?: string }`; render `<div class="block-faq">` + `{title && <h2 id={titleId} class="block-title">` + `<FaqList items={items} variant="<token>" />`; token sesuai konstrain.
  - `src/styles/faq.css`: salinan utuh aturan CSS FAQ dari `BlockRenderer.astro` (selektor `.faq-list*` mulai `.faq-list {` sampai penutup `@media (prefers-reduced-motion: reduce)` yang menyentuh faq), TANPA scoping, plus reset judul FAQ: `.block-faq .block-title { margin: 0; }`.

- [ ] **Step 1: Buat `src/styles/faq.css`** — salin blok CSS FAQ persis dari `src/components/BlockRenderer.astro` baris ~435-632 (selektor `.faq-list*` dan dua `@media`), tambah `.block-faq .block-title { margin: 0; }`.
- [ ] **Step 2: Buat `FaqList.astro`** dengan interface di atas; `import '../styles/faq.css';` di frontmatter.
- [ ] **Step 3: Buat 6 komponen varian** (`FaqAccordion.astro` + 5 suffix) sesuai interface; tiap komponen memanggil `<FaqList items={items} variant="<token>" />`.
- [ ] **Step 4: Verifikasi tidak merusak** — `npm run check` (astro sync + tsc) dan `npm test`: pass; lalu `SITE_URL=http://sinergipei.lan npm run build`: exit 0, 20 halaman, `Complete!`.
- [ ] **Step 5: Commit** — `git add src/styles/faq.css src/components/Faq*.astro && git commit -m "feat: add FAQ variant component set (FaqList + 6 variants)"`.

### Task 2: Pasang komponen ke render, schema, registry, dan konten (switc atomik, build hijau di akhir)

**Files:**
- Modify: `src/components/BlockRenderer.astro` (imports baris 1-13; cabang `block.type==='faq'` baris 190-207; hapus CSS FAQ dari `<style>` baris ~435-632)
- Modify: `src/content.config.ts` (`faqBlock` baris 263-270)
- Modify: `src/content/block-components.ts` (baris 11)
- Modify: 15 file `src/content/services/konsultan-*.yml` (blok faq: ganti `component`, hapus `variant`)
- Not modified: 4 template `_template.yml` (tetap `component: faq-accordion`, tanpa `variant` — klasik tetap valid)

**Interfaces:**
- Consumes: Set komponen dari Task 1 (`FaqList`, `FaqAccordion`, `FaqAccordionNumbered`, `FaqAccordionSplit`, `FaqAccordionCards`, `FaqAccordionFeatured`, `FaqAccordionMinimal`); prop `faqItems` yang sudah dikirim halaman.
- Produces: kontrak baru blok `type: faq` → `component` salah satu dari 6 nama; tidak ada field `variant`/`items` pada blok.

- [ ] **Step 1: Ubah schema `faqBlock` di `src/content.config.ts`** — `component: z.enum(['faq-accordion','faq-accordion-numbered','faq-accordion-split','faq-accordion-cards','faq-accordion-featured','faq-accordion-minimal'])`; hapus baris `variant` dan `items`.
- [ ] **Step 2: Ubah registry `src/content/block-components.ts`** — `faq: ['faq-accordion','faq-accordion-numbered','faq-accordion-split','faq-accordion-cards','faq-accordion-featured','faq-accordion-minimal']`.
- [ ] **Step 3: Perbarui 15 konten layanan** — pada blok faq: ganti `component: faq-accordion` → `faq-accordion-<token>` sesuai `variant` saat ini dan HAPUS baris `variant:`. Mapping token: api-q1-q2=split, haccp=numbered, iatf-16949=cards, iso-13485=minimal, iso-14001=featured, iso-17025=split, iso-21001=numbered, iso-22000=cards, iso-27001=featured, iso-28000=minimal, iso-37001=split, iso-45001=numbered, iso-55001=cards, iso-9001=minimal, smk3-pp-50-2012=split. (Skrip Python ringan yang membaca `variant:` saat ini lalu menulis `component` baru + hapus `variant:` — idempoten.)
- [ ] **Step 4: Ubah `BlockRenderer.astro`** — tambah import 6 komponen; ganti cabang faq memakai **registry objek** (pola gabungan, lihat `docs/pola-gabungan-komponen-varian.md`): `const faqComponents = { 'faq-accordion': FaqAccordion, 'faq-accordion-numbered': FaqAccordionNumbered, 'faq-accordion-split': FaqAccordionSplit, 'faq-accordion-cards': FaqAccordionCards, 'faq-accordion-featured': FaqAccordionFeatured, 'faq-accordion-minimal': FaqAccordionMinimal }`; pilih `const FaqComponent = faqComponents[block.component]`; komponen tak dikenal **harus gagal** (throw), bukan fallback diam-diam; render `<FaqComponent title={block.title} titleId={titleId} items={faqItems} />`; HAPUS seluruh aturan CSS `.faq-list*` dari `<style>`-nya.
- [ ] **Step 5: Negatif check (Review Focus 1)** — temporary: set `component: faq-accordion-nyasar` pada satu file, jalankan `npx astro sync`, pastikan error enum Zod; kembalikan.
- [ ] **Step 6: Bangun & verifikasi** — `npm run check`, `npm test` (pass), `SITE_URL=http://sinergipei.lan npm run build` exit 0; lalu untuk tiap halaman: `grep -o 'faq-list--[a-z]*' dist/services/<s>/index.html` berisi token komponen; dan `faq-list__item` tampil == JSON-LD FAQPage (script pembanding dari audit); pastikan `id="faq-konsultan-iso-9001"` dan `-title` h2 masih ada (Review Focus 5).
- [ ] **Step 7: Commit** — `git add src/components/BlockRenderer.astro src/content.config.ts src/content/block-components.ts src/content/services/konsultan-*.yml && git commit -m "feat: wire FAQ variant components into schema, registry, renderer, and content"`.

### Task 3: Dokumentasi dan verifikasi akhir

**Files:**
- Modify: `docs/pemilihan-komponen-yml.md` (daftar komponen `type: faq`)
- Already written (committed bersama Task 3): `docs/superpowers/specs/2026-12-24-faq-variant-components-design.md`, `docs/superpowers/plans/2026-12-24-faq-variant-components.md`

- [ ] **Step 1: Perbarui `docs/pemilihan-komponen-yml.md`** — entri `faq` mencantumkan 6 komponen varian.
- [ ] **Step 2: Verifikasi final** — `npm run check`, `npm test`, `SITE_URL=http://sinergipei.lan npm run build` exit 0; semua 15 halaman FAQ tampak == JSON-LD.
- [ ] **Step 3: Commit** — `git add docs && git commit -m "docs: document FAQ variant components and add design/plan records"`.

---

## Catatan pelaksana

- Repo ini tidak punya harness unit-test untuk komponen Astro (`node --test` hanya menguji `src/lib/*.mjs`); verifikasi render memakai gate build repo + assert HTML di `dist/` (pola `scripts/check-headings.mjs`). Jangan menambah test yang mengimpor `.astro`/`.ts`.
- Baris/kolom yang disebut di atas adalah acuan lokasi saat penulisan; pastikan dengan grep sebelum edit.
- Setelah Task 2, blok `faq-accordion` klasik hanya dipakai template; data FAQ tidak berubah sama sekali.
