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
- `hero` selalu `component: shared-hero` agar tinggi dan lebar konsisten di semua halaman. Komponen ini sudah ada di `src/components/SharedHero.astro`.
- `layout`/`variant` boleh mengatur susunan di dalam komponen yang sama, tetapi tidak boleh bertentangan dengan pasangan `type`/`component` yang diizinkan.
- Item isi sederhana di dalam `content-section`, misalnya `paragraph`, tidak perlu field `component` sendiri karena dirender oleh komponen bagian induknya. Registry `paragraph: rich-paragraph` disediakan untuk pemakaian mandiri di masa mendatang.

Pasangan yang saat ini terdaftar di `src/content/block-components.ts`:

| `type` | `component` yang diizinkan | Catatan |
| --- | --- | --- |
| `hero` | `shared-hero` | Hero bersama seluruh halaman. |
| `bento` | `bento-grid` | Susunan kartu bento. |
| `benefits` | `benefit-cards` | Kartu manfaat; varian melalui `variant`. |
| `scope` | `scope-cards` | Cakupan pendampingan; varian melalui `variant`. |
| `problems` | `problem-section` | Daftar tantangan; varian split/stacked. |
| `listing` | `collection-listing` | Daftar entri koleksi terbit. |
| `content-section` | `editorial-section`, `feature-list` | Bagian konten editorial/daftar fitur. Memuat paragraf sebagai item konten. |
| `paragraph` | `rich-paragraph` | Paragraf mandiri dengan teks dan segmen tautan. Di dalam `content-section`, paragraf tetap menjadi item konten dan dirender oleh komponen yang sama. |
| `howto` | `numbered-steps` | Langkah/tahapan. |
| `faq` | `faq-accordion` | Pertanyaan umum. |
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
  - type: content-section
    component: feature-list
    id: manfaat
    title: "[Judul bagian]"
    content: []
```
