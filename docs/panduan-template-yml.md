# Panduan template konten YAML

Tanggal: 22 Desember 2026

Enam file awal tersedia di `src/content/`: `pages/home.yml`, `pages/_template.yml`, `services/_template.yml`, `trainings/_template.yml`, `schedules/_template.yml`, dan `articles/_template.yml`. Keduanya dalam koleksi `pages` mewakili beranda dan halaman umum.

Teks UI bersama dan identitas perusahaan kini berada di `src/content/site.yml`; file ini bukan entri halaman dan tidak memakai ID, tanggal, atau status draft. Lihat [yaml-ke-props.md](yaml-ke-props.md).

- Semua file adalah dokumen YAML utuh tanpa pembatas frontmatter `---`.
- Nilai dalam tanda `[...]` adalah placeholder editorial yang harus diganti sebelum publikasi.
- Nilai `null` berarti data belum tersedia atau belum terverifikasi. Jangan mengubahnya menjadi klaim, URL, harga, jadwal, atau gambar palsu.
- Array kosong menandai bidang yang boleh diisi nanti, misalnya FAQ, relasi, materi, dan daftar blok tertentu.
- Semua entri diawali `draft: true`. Entri hanya boleh diubah menjadi `draft: false` setelah isi, tautan, gambar, dan data faktualnya ditinjau.
- File `_template.yml` adalah contoh untuk disalin dan diganti nama sesuai slug. Saat proyek Astro dibuat, loader koleksi harus mengecualikan file berawalan `_` atau memfilter `draft` pada seluruh rute.
- `id` entri nyata adalah integer positif yang unik secara global di lima koleksi, termasuk draft. `home.yml` memakai `id: 1`; template memakai `id: null` dan harus diberi angka baru saat disalin. `slug` dan `path` menentukan URL; `translationKey` tetap string untuk pasangan bahasa. Gunakan ID numerik untuk field relasi seperti `trainingId` dan `relatedServiceIds`.
- Pilih angka baru yang belum pernah dipakai pada koleksi mana pun; jangan mendaur ulang ID lama ketika konten dihapus atau dipindahkan. `npm run check:ids` memeriksa seluruh file konten nyata sebelum build.
- `pubDate` dan `updatedDate` memakai UTC sampai detik dengan format tepat `YYYY-MM-DDTHH:mm:ssZ`; keduanya bukan waktu build. Aturan `lastmod` sitemap ada di [tanggal-dan-sitemap.md](tanggal-dan-sitemap.md).
- `blocks` menentukan urutan dan jenis bagian halaman. Renderer Astro harus menangani setiap `type` yang didaftarkan dalam skema.
- CTA hero ditulis di dalam blok `type: hero` sebagai `primaryAction`/`secondaryAction`; CTA di bagian akhir ditulis sebagai blok `type: cta`, `component: call-to-action`. Jangan menyimpan CTA halaman yang sama di tingkat atas dan di blok hero. `href: null` berarti tombol belum dirender.
- `src/content.config.ts` mendefinisikan skema Zod untuk lima koleksi. Skema harus tetap memvalidasi seluruh field, membedakan syarat draft/konten terbit, dan menolak pasangan `type`/`component` blok yang tidak terdaftar.

Asal pemilihan field per koleksi dicatat di [audit-model-konten.md](audit-model-konten.md).
