# Design Tokens PEI Sinergi

## 1. Tujuan

Dokumen ini menjadi acuan token visual bersama untuk seluruh komponen dan halaman PEI Sinergi. Token menghindari nilai warna, radius, shadow, spacing, dan motion yang dibuat acak per komponen.

Implementasi token berada di `src/styles/global.css`; token lebar layout berada di `src/styles/layout.css`.

## 2. Identitas warna

Arah visual menggunakan oranye tua sebagai warna utama, oranye cerah sebagai aksen, permukaan krem hangat, dan biru tua sebagai warna kontras terbatas.

| Token | Nilai | Peran |
|---|---|---|
| `--brand-orange-deep` | `#9A3412` | Primary brand, tombol utama |
| `--brand-orange` | `#C2410C` | Aksen, link, penekanan |
| `--brand-orange-container` | `#FFEDD5` | Surface sorotan hangat |
| `--brand-orange-container-ink` | `#431407` | Teks di atas surface sorotan |
| `--brand-contrast` | `#0F4C81` | Kontras dan fokus keyboard |
| `--brand-contrast-deep` | `#0B355B` | Teks/permukaan kontras |
| `--brand-contrast-container` | `#E6F0FA` | Surface biru lembut |
| `--brand-orange-soft` | `#FFF3E6` | Surface hangat |
| `--md-sys-color-surface` | `#FFFBF7` | Latar utama |
| `--md-sys-color-surface-container-low` | `#FFFDF9` | Surface kartu dasar |
| `--md-sys-color-on-surface` | `#291D18` | Teks utama |
| `--md-sys-color-on-surface-variant` | `#6B5349` | Teks sekunder |

Gunakan token semantik Material 3 bila komponen membutuhkan peran warna seperti primary, on-primary, surface, outline, dan on-surface. Jangan memakai biru sebagai warna primer untuk seluruh kartu; biru adalah warna kontras yang digunakan terukur.

## 3. Tipografi

| Token | Nilai |
|---|---|
| `--type-display` | `clamp(2.75rem, 6vw, 5.5rem)` |
| `--type-h1` | `clamp(2.25rem, 4.5vw, 4rem)` |
| `--type-h2` | `clamp(1.75rem, 3vw, 2.75rem)` |
| `--type-h3` | `clamp(1.25rem, 2vw, 1.75rem)` |
| `--type-body` | `1rem` |
| `--type-label` | `0.875rem` |

Gunakan heading untuk hierarki semantik, bukan hanya ukuran visual. Hindari membuat judul kartu lebih dominan daripada heading section induknya.

## 4. Spacing

| Token | Nilai | Penggunaan |
|---|---|---|
| `--space-section` | `clamp(4rem, 8vw, 7rem)` | Jarak vertikal section |
| `--space-group` | `clamp(1.5rem, 3vw, 2.5rem)` | Jarak antar-kelompok konten |
| `--space-card` | `clamp(1.25rem, 2.5vw, 2rem)` | Padding kartu |
| `--space-grid-gap` | `clamp(1rem, 2vw, 1.5rem)` | Jarak grid |

Lebar layout tetap memakai token di `layout.css`: wide 85rem, standard 75rem, reading 47.5rem, aside 22rem, column gap 3rem, dan gutter responsif 1rem/1.5rem/2rem.

## 5. Radius, border, dan elevation

| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-xs` | `0.5rem` | Badge dan kontrol kecil |
| `--radius-sm` | `0.75rem` | Panel kecil |
| `--radius-md` | `1rem` | Card/accordion ringkas |
| `--radius-lg` | `1.25rem` | Kartu dan panel |
| `--radius-xl` | `1.5rem` | Kartu/section besar |
| `--radius-2xl` | `2rem` | Permukaan hero/feature besar |
| `--radius-pill` | `999px` | Chip dan tombol pill |
| `--border-width-default` | `1px` | Border normal |
| `--border-width-emphasis` | `2px` | Penekanan border terpilih |
| `--elevation-1` | Shadow ringan | Permukaan dasar yang perlu sedikit pemisahan |
| `--elevation-2` | Shadow sedang | Kartu interaktif/terangkat |
| `--elevation-3` | Shadow kuat | Overlay atau elemen yang benar-benar berada di atas |

Elevation dipakai seperlunya. Identitas keluarga komponen terutama dibedakan lewat bentuk, komposisi, struktur, dan hirarki; bukan hanya shadow.

## 6. Motion dan interaksi

| Token | Nilai | Penggunaan |
|---|---|---|
| `--motion-fast` | `160ms` | Hover/focus sederhana |
| `--motion-standard` | `240ms` | Transisi komponen |
| `--motion-emphasis` | `360ms` | Reveal atau penekanan terpilih |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Interaksi standar |
| `--ease-emphasized` | `cubic-bezier(0.16, 1, 0.3, 1)` | Gerak masuk yang halus |

Semua konten penting harus tetap terlihat tanpa JavaScript atau animasi. Hormati `prefers-reduced-motion`. Hindari parallax, gerakan terus-menerus, atau animasi yang menghambat pembacaan.

## 7. Kontrol dan ikon

| Token | Nilai |
|---|---|
| `--control-min-height` | `2.75rem` |
| `--icon-size-sm` | `1rem` |
| `--icon-size-md` | `1.25rem` |
| `--icon-size-lg` | `1.5rem` |

Ukuran ikon dapat berubah berdasarkan konteks, tetapi satu keluarga komponen harus konsisten. Ikon dekoratif tidak menggantikan label yang dibutuhkan untuk memahami aksi.

## 8. Aturan pemakaian

1. Utamakan token semantik; hindari nilai hard-coded berulang di banyak komponen.
2. Token tidak boleh dipakai untuk menyamarkan perbedaan fungsi antar-keluarga.
3. Setiap keluarga komponen boleh menentukan komposisi khas, tetapi tetap memakai skala warna, radius, spacing, dan motion bersama.
4. Jangan menggunakan warna sebagai satu-satunya pembeda status atau makna.
5. Pastikan kontras teks mengikuti WCAG AA.
6. Penambahan token baru harus memiliki kebutuhan lintas komponen, bukan hanya kebutuhan satu elemen yang dapat ditangani secara lokal.
7. Jika token diubah, periksa dampaknya terhadap komponen existing dan perbarui dokumentasi ini.
