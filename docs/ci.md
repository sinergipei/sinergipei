# Continuous Integration (CI)

Workflow CI berada di `.github/workflows/ci.yml`.

## Kapan CI berjalan?

- Setiap push ke branch `main`.
- Setiap pull request yang menargetkan `main`.
- Secara manual melalui tab **Actions** di GitHub dengan memilih workflow **CI** lalu **Run workflow**.

## Pemeriksaan yang dijalankan

Job `Validate, test, and build` berjalan di Ubuntu dengan Node.js 22.23.4 (sesuai batas minimum di `package.json`). Workflow menetapkan `SITE_URL=http://konsultan-iso.lan` pada level job agar konfigurasi Astro memiliki origin ketika dijalankan di runner CI.\n\nPemeriksaan terakhir pada commit `38b97f6` (run #3) berstatus **success**; seluruh langkah validasi, test, dan build selesai tanpa kegagalan.\n\nLangkah yang dijalankan:

1. `npm ci` — memasang dependency secara deterministik dari `package-lock.json`.
2. `npm run check` — menjalankan validasi ID konten, `astro sync`, dan pemeriksaan TypeScript.
3. `npm test` — menjalankan seluruh tes Node.js pada `tests/*.test.mjs`.
4. `npm run build` — menjalankan pemeriksaan proyek dan membangun situs produksi.

Jika salah satu langkah gagal, job dan workflow berstatus **failure**. Perbaiki error pada log langkah yang gagal, push perubahan, lalu CI akan berjalan kembali.

## Memantau hasil

1. Buka repository GitHub.
2. Pilih tab **Actions**.
3. Pilih workflow **CI** untuk melihat daftar run.
4. Buka run terbaru, lalu buka job **Validate, test, and build** untuk melihat log per langkah.
5. Untuk pull request, periksa bagian **Checks**. Pull request sebaiknya tidak digabung sebelum CI berstatus sukses.

## Menjalankan pemeriksaan yang sama secara lokal

```bash
npm ci
npm run check
npm test
npm run build
```

## Batas workflow saat ini

Workflow ini memvalidasi kualitas kode, konten, tes, dan build. Workflow belum melakukan deployment, belum menguji tampilan melalui browser, dan belum memeriksa tautan eksternal. Status CI yang sukses bukan pengganti review visual/responsif atau persetujuan konten sebelum halaman draft dipublikasikan.
