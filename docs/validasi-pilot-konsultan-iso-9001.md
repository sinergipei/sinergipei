# Validasi Pilot — Konsultan ISO 9001:2026

Tanggal pembaruan: 23 Desember 2026  
Status: validasi tahap 7/7 sedang berjalan  
Route preview development: `/services/konsultan-iso-9001/`

## 1. Pemeriksaan statis yang telah dilakukan

| Pemeriksaan | Status | Catatan |
|---|---|---|
| Registry blok | Ditinjau | `benefits`, `scope`, dan `problems` sudah didaftarkan. |
| Skema Zod | Ditinjau | Skema item, varian, dan blok baru telah ditambahkan. |
| SectionShell | Ditinjau | Jenis section baru sudah termasuk dalam union `kind`. |
| BlockRenderer | Ditinjau | Blok baru diarahkan ke komponen keluarga yang sesuai. |
| Process Steps | Ditinjau | Blok `howto` menggunakan `ProcessSteps` dan meneruskan varian. |
| Data layanan | Ditinjau | Field utama service dan blok halaman telah disusun mengikuti skema yang terlihat. |
| Status draft | Sesuai | `draft: true`, `contentStatus: needs-review`, `reviewedAt: null`. |
| Preview draft | Ditinjau | Route memasukkan draft hanya saat development, tanpa JSON-LD dan dengan meta noindex. |
| SEO dasar | Ditinjau | Title, meta description, slug, canonical route, dan H1 telah disiapkan. |
| Batas klaim | Ditinjau | Konten menyatakan PEI Sinergi sebagai konsultan, bukan lembaga sertifikasi. |

## 2. Pemeriksaan yang masih harus dijalankan pada lingkungan lokal

| Pemeriksaan | Status |
|---|---|
| `npm run check:ids` | Menunggu eksekusi lokal |
| `npm run check` | Menunggu eksekusi lokal |
| `npm run test` | Menunggu eksekusi lokal |
| `npm run build` | Menunggu eksekusi lokal setelah seluruh perubahan |
| Buka route preview pada browser | Menunggu pemeriksaan visual |
| Desktop, tablet, dan mobile | Menunggu pemeriksaan visual |
| Keyboard, focus-visible, reduced-motion | Menunggu pemeriksaan aksesibilitas |
| Validasi canonical, noindex draft, dan JSON-LD produksi | Menunggu hasil build/preview |
| Review teknis dan persetujuan copy oleh PEI Sinergi | Menunggu persetujuan internal |

## 3. Langkah uji lokal

1. Sinkronkan branch `main`.
2. Jalankan `npm run check:ids`.
3. Jalankan `npm run check`.
4. Jalankan `npm run test`.
5. Jalankan `npm run build`.
6. Jalankan `npm run dev`, lalu buka `/services/konsultan-iso-9001/`.
7. Periksa komposisi hero, tantangan, manfaat, ruang lingkup, tahapan, FAQ, dan CTA pada desktop serta mobile.
8. Pastikan halaman draft menampilkan `noindex,nofollow` dan tidak mengeluarkan JSON-LD.
9. Jangan ubah `draft: true` sebelum review konten dan keputusan publikasi selesai.

## 4. Catatan penting

Pernyataan pemilik repository bahwa build lokal sebelumnya lulus dicatat sebagai baseline sebelum komponen dan halaman pilot terbaru ditambahkan. Pernyataan tersebut tidak menggantikan pengujian ulang terhadap perubahan terbaru.

Tidak ada klaim bahwa build, test, pemeriksaan ID, atau browser QA sudah lulus dalam sesi ini karena perintah tersebut belum dijalankan pada working tree lokal.
