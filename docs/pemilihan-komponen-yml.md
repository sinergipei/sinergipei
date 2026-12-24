# Pemilihan komponen dari blok YAML

Tanggal: 22 Desember 2026

## Temuan di Adyuta Academy

- `src/content/trainings/*.md` menulis `type`, `component`, dan kadang `variant` pada blok. Contohnya `type: training-content-section` dengan `component: ocla-objective-path`.
- `src/content.config.ts` membatasi pilihan `component` pada blok pelatihan melalui `z.literal()` atau `z.enum()`.
- `src/components/TrainingBlockRenderer.astro` memilih komponen dari registry berdasarkan `component`; bila tidak ada, ia memakai `type` sebagai fallback.
- Blok `services` dan `articles` di renderer masing-masing lebih banyak memakai `type` sebagai kunci komponen. Blok `schedules` dapat memuat `component`, tetapi skema jadwal saat ini menerima record blok yang longgar.

## Aturan untuk Konsultan ISO

- Tiap blok tingkat halaman dalam `pages`, `services`, `trainings`, `schedules`, dan `articles` menyebut **`type` dan `component`**. `type` menjelaskan isi/semantik; `component` memilih tampilan Astro.
- Daftar pasangan yang diizinkan berada di `src/content/block-components.ts`. Skema Zod (`src/content.config.ts`) dan renderer harus menolak pasangan yang tidak terdaftar. Renderer harus melempar galat yang menyebut file dan ID blok bila komponen tidak tersedia; jangan diam-diam menghilangkan blok.
- `hero` memilih komposisi melalui `component`: `shared-hero`, `split-hero`, `editorial-hero`, atau `visual-hero`. Semua variant memakai kontrak data yang sama dan slot media opsional dari `HeroMedia.astro`; gambar kosong atau gagal dimuat tetap menampilkan fallback tanpa merusak layout.
- `visualVariant` bersifat opsional dan hanya dipakai untuk modifier visual yang terdaftar pada komponen tertentu. `visualVariant: environmental`, `quality`, `safety`, `security`, dan `food-safety` digunakan pada `component: split-hero`; varian `environmental`, `safety`, dan `security` divalidasi khusus agar tidak dipasang pada komponen Hero lain. Tanpa properti ini, SplitHero mempertahankan tampilan default.
- `layout`/`variant` boleh mengatur susunan di dalam komponen yang sama, tetapi tidak boleh bertentangan dengan pasangan `type`/`component` yang diizinkan.
- Tidak ada blok paragraf polos. Teks editorial diurutkan dalam komponen visual terstruktur. Jika tautan perlu berada di tengah paragraf, gunakan `linked-paragraph` dengan `segments` yang memuat setidaknya satu `href`; skema menolak `RichParagraph` tanpa tautan.

Pasangan yang saat ini terdaftar di `src/content/block-components.ts`:

| `type` | `component` yang diizinkan | Catatan |
| --- | --- | --- |
| `hero` | `shared-hero`, `split-hero`, `editorial-hero`, `visual-hero` | Pilih komposisi hero; seluruh variant mendukung image opsional dan fallback visual. `visualVariant: environmental`, `safety`, `security`, dan `food-safety` hanya untuk `split-hero`. |
| `bento` | `bento-grid`, `bento-2x2-featured`, `bento-2x2-editorial`, `bento-2x2-alternating` | Grid umum tetap untuk konten lama. Komponen 2×2 wajib menerima empat item; pilih varian sesuai komposisi visual. |
| `benefits` | `benefit-cards` | Kartu manfaat; varian melalui `variant`. |
| `scope` | `scope-cards` | Cakupan pendampingan; varian melalui `variant`. |
| `problems` | `problem-section` | Daftar tantangan; varian split/stacked. |
| `listing` | `collection-listing` | Daftar entri koleksi terbit. |
| `content-section` | `editorial-section`, `standard-overview`, `audience-mosaic`, `deliverables-panel` | Overview standar memakai fakta visual; audiens dan hasil kerja mengambil daftar dari field layanan melalui `source`. EditorialSection hanya untuk paragraf bertautan. |
| `linked-paragraph` | `rich-paragraph` | Paragraf mandiri khusus segmen yang memuat setidaknya satu tautan. |
| `howto` | `numbered-steps` | Langkah/tahapan. |
| `faq` | `faq-accordion`, `faq-accordion-numbered`, `faq-accordion-split`, `faq-accordion-cards`, `faq-accordion-featured`, `faq-accordion-minimal` | Pertanyaan umum. Pilih satu komponen varian dari frontmatter; data item diambil dari frontmatter `faq:` konten. |
| `cta` | `call-to-action` | Ajakan tindakan akhir bagian. |
| `training-summary` | `summary-grid` | Ringkasan program pelatihan. |
| `schedule-summary` | `summary-grid` | Ringkasan jadwal. |
| `schedule-list` | `schedule-list` | Daftar jadwal terkait pelatihan. |

Komponen Astro untuk pasangan di atas dibuat sesuai kebutuhan route; registry dan skema tetap menjadi sumber kebenaran pasangan yang sah.

Contoh:

```yaml
blocks:
  - type: hero
    component: shared-hero
    id: hero-home
    title: "[Judul halaman]"
    description: "[Pengantar]"
  - type: scope
    component: scope-cards
    id: cakupan
    title: "[Judul cakupan]"
    items: []
```
