# Perbandingan lebar layout repo referensi

Tanggal: 22 Desember 2026. Angka berikut adalah batas maksimum kontainer; ruang konten nyata dapat lebih kecil bila padding berada di dalam kontainer.

| Repo | Kontainer utama | Kontainer lain | Gutter/responsif | Hero |
| --- | --- | --- | --- | --- |
| TNV Certification | `wide`/`--content-wide`: **72rem = 1152px** | `standard` 64rem = 1024px; `landing` 76rem = 1216px; `reading` 48rem = 768px | Padding dalam kontainer: 16px, 24px mulai 640px, 32px mulai 1024px | `MainMenuHero` memakai `--content-wide` **1152px** untuk isi hero; section gambar penuh viewport. |
| Adyutainfo | `--container`: **1240px** | Beberapa bagian memakai batas teks tersendiri, misalnya judul hero 850px | Lebar `min(1240px, 100% - 2 × 20px)`; di bawah 700px menjadi `100% - 36px` | `HeroSection` memakai `.catalog-container` yang sama, **1240px** maksimum. |
| Adyuta Academy | `--container`: **1160px** | `--container-reading`: **760px** | Lebar `min(1160px, 100% - 48px)`; di bawah 700px `100% - 32px` | `PageHero` memakai `.container` yang sama, **1160px** maksimum. |
| Pusat Training | `Container` default `max-w-7xl`: **80rem = 1280px** | `narrow` `max-w-4xl`: 56rem = 896px; `wide` `max-w-screen-2xl`: 96rem = 1536px | Padding dalam kontainer: 20px, 24px mulai 640px, 32px mulai 1024px | `HomeHero` memakai `Container` default **1280px**. Training detail memakai grid khusus. |
| Konsultan ISO saat ini | `wide` **85rem = 1360px**; `standard` 75rem = 1200px; `reading` 47.5rem = 760px | Aside maksimum 22rem = 352px; jarak kolom 3rem = 48px | Padding dalam kontainer: 16px, 24px mulai 640px, 32px mulai 1024px | `SharedHero` memakai `wide` **1360px**; section hero penuh viewport. |

`max-w-7xl`, `max-w-4xl`, dan `max-w-screen-2xl` pada Pusat Training dikonfirmasi dari CSS Tailwind 4 yang terpasang dan CSS hasil build repo tersebut. Angka `rem` di tabel dihitung dengan ukuran root standar 16px.

## Sumber lokal

- TNV: `../tnvcertification/src/styles/global.css`, `src/components/Container.astro`, `src/components/MainMenuHero.astro`.
- Adyutainfo: `../adyutainfo/src/styles/tokens.css`, `src/styles/catalog.css`.
- Adyuta Academy: `../adyuta-academy/src/styles/global.css`, `src/components/PageHero.astro`.
- Pusat Training: `../pusattraining/pusattraining/src/components/shared/Container.astro`, `node_modules/tailwindcss/theme.css`, `src/blocks/home/HomeHero.astro`.
