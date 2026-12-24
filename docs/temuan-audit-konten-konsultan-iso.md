# Temuan Audit: Konten Layanan Konsultan ISO terhadap Dokumen Strategi Dual Semantic SEO

- Tanggal audit: 24 Desember 2026
- Acuan audit: `docs/strategi-dual-semantic-seo-konsultan-dan-konsultasi-iso.md`
- Objek audit: seluruh konten layanan Konsultan ISO (Kelompok A) di `src/content/services/` — 15 file terbit (`draft: false`)
- Metode: perbandingan isi YAML, HTML hasil build (`dist/`), dan kode yang merendernya (`src/content.config.ts`, `src/components/BlockRenderer.astro`, `src/lib/structured-data.mjs`, `src/pages/services/[slug].astro`, `src/content/block-components.ts`)
- Status repo saat audit: `HEAD == origin/main` (commit `87ae8d9`), working tree bersih

## Catatan lingkup

Dokumen strategi disusun *setelah* konten layanan ditulis dan di-commit. Karena itu audit menilai kesesuaian konten eksisting terhadap pedoman dokumen, bukan kepatuhan proses penulisan. Ketentuan yang ditujukan untuk produksi **Kelompok B (Konsultasi ISO)** yang belum dibuat (mis. §5.2, sebagian §5.3, §8.3) dicatat hanya sebagai risiko antisipatif, bukan pelanggaran konten eksisting.

---

## Ringkasan kepatuhan per klausa

| Klausa dokumen | Hasil | Keterangan |
|---|---|---|
| §8.4 Batas klaim bisnis/sertifikasi | Patuh | Semua 15 halaman menegaskan bukan lembaga/badan sertifikasi, tidak menerbitkan sertifikat, tidak menjamin kelulusan |
| §9 poin 1 & §6 H1 — konsistensi istilah | Patuh | H1 seluruh halaman memakai pola "Konsultan <standar>" (hero `title: Konsultan` + `titleAccent`) |
| §6 CTA | Patuh | Tiap halaman punya CTA "Diskusikan kebutuhan organisasi" menuju WhatsApp, dirender theme lewat field `cta:` |
| §7.1 Internal linking | Patuh (dengan catatan) | Navigasi antar seluruh layanan Konsultan lengkap; pasangan "Konsultasi" belum ada karena Kelompok B belum diproduksi |
| §4 Inventaris pasangan layanan | Tidak sesuai | 15 file terbit; HACCP & SMK3 tidak ada di tabel; API Q1 & Q2 satu file |
| §9/§6 FAQ — satu sumber data | Tidak sesuai | Field frontmatter `faq:` tidak pernah dirender; duplikat & divergen dengan blok FAQ |

---

## Temuan A — §4 Inventaris tidak sesuai dengan keadaan repo (tinggi)

**Fakta repo:** 15 file layanan terbit di `src/content/services/`:
`konsultan-api-q1-q2`, `konsultan-haccp`, `konsultan-iatf-16949`, `konsultan-iso-13485`, `konsultan-iso-14001`, `konsultan-iso-17025`, `konsultan-iso-21001`, `konsultan-iso-22000`, `konsultan-iso-27001`, `konsultan-iso-28000`, `konsultan-iso-37001`, `konsultan-iso-45001`, `konsultan-iso-55001`, `konsultan-iso-9001`, `konsultan-smk3-pp-50-2012`.

**Ketidaksesuaian dengan dokumen §4:**

1. **Dua halaman terbit tidak masuk tabel 14 pasangan**: `Konsultan HACCP` dan `Konsultan SMK3 PP 50/2012` tidak tercantum di tabel §4 (baris 84–99). Akibatnya rencana "14 pasangan / 28 halaman" tidak mencakup dua layanan yang justru sudah terbit. Jumlah halaman layanan existing adalah 15: 11 layanan ISO, IATF 16949, HACCP, SMK3 PP 50/2012, dan satu halaman gabungan API Q1 & API Q2. Dengan demikian, perencanaan pasangan perlu memakai 15 halaman, bukan 14.
2. **API Q1 & Q2 digabung dalam satu file dan satu halaman**: `konsultan-api-q1-q2.yml` → `/services/konsultan-api-q1-q2/`. Dokumen memperkirakan dua file terpisah (`konsultan-api-q1.yml`, `konsultan-api-q2.yml`) dan catatan §4 menyatakan keduanya "belum ditemukan, status keberadaan/slug aktifnya harus diverifikasi". Pernyataan itu keliru terhadap repo saat ini: kontennya ada, tetapi berbagi satu slug. Implikasi strategi: bila ingin pasangan "Konsultasi API Q1" dan "Konsultasi API Q2" terpisah, perlu keputusan slug/path baru yang disengaja dan belum boleh dibuat sebelum konfirmasi.
3. **Pernyataan "11 berkas layanan ISO terkonfirmasi" kurang akurat**: catatan §4 menyebut 11 berkas layanan ISO sesuai pola `konsultan-*.yml`; kenyataannya 15 berkas terbit (11 layanan ISO + IATF 16949 + HACCP + SMK3 + API gabungan). Perlu audit inventaris ulang sebelum menyusun Master Content Architecture (§11 Tahap 1–2) dan baseline §10.1.

**Rekomendasi:** perbarui tabel §4 dan catatannya agar mencerminkan 15 halaman existing; gunakan satu pasangan gabungan API Q1 & API Q2 selama halaman existing masih satu URL; sertakan HACCP dan SMK3 dalam Master Content Architecture sebelum produksi Kelompok B; jangan membuat halaman duplikat untuk API.

---

## Temuan B — Field frontmatter `faq:` adalah data mati dan berduplikasi dengan blok FAQ (tinggi)

**Fakta teknis:**
- Schema menyediakan field `faq` di `src/content.config.ts` untuk koleksi `services` (baris 414), `trainings` (baris 447), dan `schedules` (baris 496).
- Tidak ada satu pun kode yang membaca field tersebut: pencarian `data.faq`, `.data.faq`, `page.faq`, `entry.faq` di seluruh `src/` (`.astro`, `.mjs`, `.ts`) tidak menghasilkan pemakai mana pun. Satu-satunya referensi `.faq` di `src/components/BlockRenderer.astro` adalah kelas CSS (`faq-list*`) dan pengecekan `block.type === 'faq'`.
- FAQ yang benar-benar dirender (HTML dan JSON-LD `FAQPage`) hanya berasal dari **blok `faq-accordion`** (`src/lib/structured-data.mjs` baris 121 membaca `block.type === 'faq' && block.items`), dirender oleh `BlockRenderer.astro` baris 189.
- Artinya seluruh 15 halaman menyimpan FAQ dua kali dalam satu file: field `faq:` (frontmatter, tidak di-render) dan blok `faq-accordion` (dirender). Konten frontmatter tidak pernah menjangkau pengguna maupun mesin pencari.

**Konsekuensi — duplikasi dan divergensi:**
- Karena dua sumber itu tidak dibaca/digabungkan, keduanya dapat (dan memang) berbeda tanpa disadari. Hasil perbandingan pertanyaan (normalisasi huruf kecil/tanpa tanda baca):
  - Hanya **ISO 14001** yang benar-benar identik (8/8).
  - **ISO 9001**: 5 vs 5 item, hanya 1 pertanyaan yang sama; frasa lain ditulis ulang berbeda.
  - **SMK3 PP 50/2012**: 9 vs 9 item, hanya 1 yang sama.
  - Sebagian besar lainnya: blok FAQ (yang dirender) merupakan *subset* dengan frasa berbeda; item kaya di frontmatter hilang dari halaman terbit (mis. ISO 17025 10 item frontmatter vs 6 item blok).
- Ini melanggar semangat §9 poin 5 (satu sumber informasi yang konsisten) dan §6/§8.2 (dua sumber data terbit berisiko memunculkan FAQ yang tidak konsisten bila kelak salah satu dirender).

**Rekomendasi:** hapus field `faq:` dari file layanan (dan dari schema `services`/`trainings`/`schedules` bila tidak akan dipakai), atau jadikan blok `faq-accordion` sebagai satu-satunya sumber dan pindahkan item yang masih berguna dari frontmatter ke blok. Pastikan klausa batas sertifikasi §8.4 tetap berada di blok FAQ ter-render setelah pembersihan.

---

## Temuan C — Kerangka blok seragam di seluruh halaman (sedang — risiko, bukan pelanggaran eksisting)

14 dari 15 halaman memakai urutan blok yang persis sama: `split-hero`, `problem-section`, `benefit-cards`, `standard-overview`, `bento-2x2-editorial`, `audience-mosaic`, `deliverables-panel`, `scope-cards`, `numbered-steps`, `faq-accordion`. Satu-satunya variasi: SMK3 memakai `bento-grid` menggantikan `bento-2x2-editorial`.

**Penilaian:** §8.3 (larangan "template yang hanya mengganti nama standar" / doorway page) secara eksplisit ditujukan ke halaman baru Kelompok B, sehingga bukan pelanggaran untuk halaman existing. Namun pola kerangka identik adalah risiko yang harus diwaspadai saat mereplikasi ke Kelompok B. Verifikasi awal menunjukkan isi blok *spesifik per standar* (pertanyaan FAQ, dedicated terms, contoh ruang lingkup berbeda), sehingga bukan duplikasi tipis; tetapi perlu pembuktian formal bahwa substansi tiap blok berbeda secara bermakna antar pasangan saat Kelompok B diproduksi.

**Rekomendasi:** jadikan kerangka ini semacam pelajaran — untuk Kelompok B gunakan outline berbeda sesuai §5.2/§5.3 dan §8.1 (bukan menyalin kerangka Kelompok A).

---

## Temuan D — Status review konten belum tuntas (proses — risiko kepatuhan klaim)

- 14 dari 15 layanan berstatus `contentStatus: needs-review`; hanya ISO 9001 yang `published-copy`; **seluruhnya `reviewedAt: null`**.
- Checklist §12 bagian Review (klaim dan fakta telah ditinjau, status review dicatat) belum terpenuhi untuk hampir semua halaman.
- Dokumen §5.3/§8 menekankan konten harus faktual dan tidak boleh menciptakan layanan/kualifikasi yang belum benar-benar disediakan. Dengan status `needs-review`, klaim seperti edisi standar (mis. "ISO 14001:2026", "ISO 21001:2025", "ISO 37001:2025") belum diverifikasi oleh penanggung jawab — data riset pendukung memang ada di `docs/riset-konsultan-*.md`, namun belum ada pengesahan final.

**Rekomendasi:** sebelum/bersamaan dengan produksi Kelompok B, selesaikan review penanggung jawab untuk 15 halaman dan catat `reviewedAt`/`contentStatus` sesuai konvensi.

---

## Temuan E — Minor: format catatan §4 dokumen

Catatan §4 (baris 101) memuat literal `\n\n` sehingga merender sebagai teks `\n\n`, bukan paragraf. Perbaiki menjadi baris kosong biasa. Tidak memengaruhi build.

---

## Lampiran — Perbandingan jumlah item FAQ (frontmatter vs blok ter-render)

| File layanan | Item frontmatter | Item blok (ter-render) | Pertanyaan sama | Keterangan |
|---|---:|---:|---:|---|
| konsultan-api-q1-q2 | 10 | 7 | 2 | Blok adalah subset, frasa beda |
| konsultan-haccp | 9 | 8 | 4 | Blok punya item unik "pengujian laboratorium" |
| konsultan-iatf-16949 | 10 | 9 | 7 | Frasa sebagian beda |
| konsultan-iso-13485 | 8 | 5 | 3 | Blok subset; frontmatter lebih kaya |
| konsultan-iso-14001 | 8 | 8 | 8 | Identik |
| konsultan-iso-17025 | 10 | 6 | 2 | Blok subset; frontmatter lebih kaya |
| konsultan-iso-21001 | 10 | 6 | 3 | Frasa beda (mis. "acuan terbaru:2025") |
| konsultan-iso-22000 | 9 | 8 | 6 | Frasa beda |
| konsultan-iso-27001 | 8 | 7 | 3 | Frasa beda; blok punya item "penetration testing" |
| konsultan-iso-28000 | 10 | 7 | 5 | Blok subset |
| konsultan-iso-37001 | 8 | 6 | 2 | Frasa beda |
| konsultan-iso-45001 | 8 | 7 | 6 | Frasa beda |
| konsultan-iso-55001 | 10 | 8 | 7 | Frasa beda |
| konsultan-iso-9001 | 5 | 5 | 1 | Hampir seluruh frasa ditulis ulang |
| konsultan-smk3-pp-50-2012 | 9 | 9 | 1 | Hampir seluruh frasa ditulis ulang |

---

## Simpulan dan prioritas tindakan

| Prioritas | Tindakan | Terkait temuan |
|---|---|---|
| 1 | Pilih satu sumber FAQ (hapus field `faq:` frontmatter atau pindahkan ke blok) dan selaraskan isinya | B |
| 2 | Perbarui inventaris §4 dokumen: 15 halaman existing (tambah HACCP & SMK3), putuskan slug API | A |
| 3 | Selesaikan review penanggung jawab (`contentStatus`, `reviewedAt`) sebelum produksi Kelompok B | D |
| 4 | Saat memproduksi Kelompok B, jangan menyalin kerangka/FAQ Kelompok A; gunakan outline berbeda | C, §5.2/§5.3/§8.1 |
| 5 | Perbaiki literal `\n\n` di catatan §4 dokumen | E |
