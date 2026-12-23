# Kompatibilitas CPU saat compile

## Temuan dari repo referensi

Server ini memakai Intel Xeon E5-1410 v2. `lscpu` menunjukkan AVX, tetapi tidak menunjukkan AVX2. Masalah yang pernah dialami repo referensi adalah kegagalan instruksi native (`Illegal instruction`, SIGILL, kode keluar 132), bukan sekadar penggunaan CPU yang tinggi.

| Repo | Cara yang dipakai | Bukti/catatan |
| --- | --- | --- |
| `adyutainfo` | npm `overrides` untuk Astro `7.4.0`, `@astrojs/compiler-binding` `0.5.2`, Vite `8.3.4`, Rolldown dan binding Linux `1.2.14` | `docs/superpowers/plans/2026-12-09-adyuta-website.md` mencatat versi binding `0.5.3` pernah memicu SIGILL pada CPU tanpa AVX2. |
| `adyuta-academy` | Lima pin yang sama di `package.json` | `docs/REPOSITORY-COMMIT-REVIEW.md` mencatat risiko ketidakcocokan deklarasi dependency `compiler-rs@0.5.3` dengan override binding `0.5.2`. |
| `pusattraining/pusattraining` | Lima pin yang sama di `package.json` | `package.json` dan lockfile menjadi sumber versi terpasang. |
| `tnvcertification` | pnpm override hanya untuk `@astrojs/compiler-binding@0.5.2` di `pnpm-workspace.yaml` | `docs/agent-operational-memory.md` mencatat `0.5.3` gagal pada Xeon E5-1410 v2 dan `0.5.2` berhasil; belum membuktikan semua versi lain gagal. |

Pin lama tersebut adalah solusi untuk kombinasi paket yang diuji oleh masing-masing repo. Jangan menyalinnya ke proyek ini tanpa gejala yang sama dan uji versi yang terpasang. Penurunan satu binding secara paksa dapat menghasilkan pasangan versi `compiler-rs`/binding yang tidak selaras.

## Keadaan proyek ini pada 23 Desember 2026

`package-lock.json` dan `npm ls` menunjukkan baseline yang berhasil diuji berikut:

| Paket | Versi |
| --- | --- |
| Node.js minimum proyek | `22.23.4` |
| Astro | `7.5.3` |
| `@astrojs/compiler-rs` | `0.6.0` |
| `@astrojs/compiler-binding` dan binding Linux GNU | `0.6.0` |
| Vite | `8.4.5` |
| Rolldown dan binding Linux GNU | `1.5.1` |

Pada CPU yang sama, `SITE_URL=http://konsultan-iso.lan npm run build` berhasil dengan rangkaian versi tersebut. **Gunakan rangkaian ini sebagai baseline untuk repo lain** pada host yang sama. Samakan paket-paketnya bersama-sama, lalu buat lockfile sesuai package manager repo target. Jangan hanya mengganti versi Astro atau compiler binding secara terpisah. Setelah ditiru, pastikan versi aktual dari lockfile dan jalankan `check` serta build di host target. Keberhasilan ini terbukti pada instalasi dan host yang diuji, bukan jaminan semua versi berikutnya kompatibel.

## Prosedur bila compile gagal

1. Catat kode keluar dan tahap yang gagal (`astro sync`, `tsc`, atau `astro build`). Kode 132/SIGILL mengarah ke binary native; error JavaScript/TypeScript atau proses yang dibunuh karena memori adalah kasus berbeda.
2. Periksa CPU dengan `lscpu` dan versi yang benar-benar terpasang dengan `npm ls astro @astrojs/compiler-rs @astrojs/compiler-binding @astrojs/compiler-binding-linux-x64-gnu vite rolldown @rolldown/binding-linux-x64-gnu`.
3. Pulihkan instalasi dari lockfile yang terakhir berhasil memakai `npm ci`, lalu jalankan `SITE_URL=http://konsultan-iso.lan npm run check` dan `SITE_URL=http://konsultan-iso.lan npm run build` di checkout proyek ini.
4. Bila perubahan dependency memang memicu SIGILL, bandingkan perubahan lockfile, lalu pin **rangkaian versi yang terbukti kompatibel** dengan Astro dan `compiler-rs` yang dipakai. Uji pasangan native yang benar-benar terpasang; jangan menganggap pin milik repo lain cocok untuk Astro yang lebih baru.

Untuk mengurangi waktu/kerja CPU pada pengembangan biasa, gunakan `astro dev` dan validasi terarah sebelum build penuh. Build produksi tetap harus menghasilkan seluruh situs. Strategi TNV di `docs/build-strategy.md` melakukan pemeriksaan awal selektif pada konten yang berubah, tetapi tetap menjalankan build Astro lengkap untuk artefak akhir.
