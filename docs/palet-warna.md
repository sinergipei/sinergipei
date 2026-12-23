# Palet warna oranye

## Arah

Gunakan oranye tua (burnt orange) sebagai warna merek utama, oranye yang lebih cerah untuk aksen/link, serta permukaan krem hangat untuk ruang konten. Oranye tua menjaga kontras tinggi untuk tombol dan heading; permukaan krem pucat menjaga halaman tetap terang dan nyaman dibaca. Satu aksen biru dingin dipakai terbatas untuk fokus keyboard agar terlihat jelas di atas permukaan oranye maupun putih.

## Token yang diterapkan

| Peran | Warna | Penggunaan |
| --- | --- | --- |
| Primary | `#9A3412` | Tombol utama, heading/area merek, ikon utama |
| On primary | `#FFFFFF` | Teks dan ikon pada primary |
| Primary container | `#FFEDD5` | Panel sorotan lembut, CTA, indikator navigasi aktif |
| On primary container | `#431407` | Teks di panel primary container |
| Secondary | `#C2410C` | Link, hover, indikator sekunder |
| On secondary | `#FFFFFF` | Teks pada secondary |
| Surface | `#FFFBF7` | Latar utama halaman |
| Surface container | `#FFF3E6` | Hero, navigasi ponsel, bidang alternatif |
| Surface container low | `#FFFDF9` | Permukaan card |
| On surface | `#291D18` | Teks utama |
| Muted text | `#6B5349` | Teks sekunder dan keterangan |
| Outline | `#9C857A` | Garis pemisah kuat |
| Outline variant | `#E7D5C9` | Border card, header, dan FAQ |
| Inverse surface | `#2A150D` | Latar footer |
| Focus accent | `#0F4C81` | Ring `focus-visible` agar kontras di atas oranye maupun krem |

Token semantik tersebut diterapkan di `src/styles/global.css` sebagai `--brand-*` dan pemetaan warna Material 3 `--md-sys-color-*`. Skala tipografi, whitespace, dan durasi transisi tersedia di `:root` sebagai `--type-*`, `--space-*`, dan `--motion-*`.

## Pemeriksaan kontras

Rasio dihitung dari nilai sRGB dengan rumus WCAG. Teks normal memerlukan minimal 4.5:1; teks besar minimal 3:1.

| Pasangan foreground/background | Rasio | Hasil untuk teks normal |
| --- | ---: | --- |
| `#9A3412` / `#FFFFFF` | 7.31:1 | Lulus |
| `#9A3412` / `#FFF3E6` | 6.64:1 | Lulus |
| `#C2410C` / `#FFFFFF` | 5.18:1 | Lulus |
| `#C2410C` / `#FFFBF7` | 5.03:1 | Lulus |
| `#431407` / `#FFEDD5` | 13.66:1 | Lulus |
| `#291D18` / `#FFFBF7` | 15.89:1 | Lulus |
| `#6B5349` / `#FFFBF7` | 6.89:1 | Lulus |
| `#0F4C81` / `#FFFFFF` | 8.86:1 | Lulus |

## Aturan pemakaian

- Gunakan `#9A3412` sebagai primary yang konsisten di seluruh halaman dengan teks putih (`#FFFFFF`).
- Gunakan secondary `#C2410C` untuk link dan hover di permukaan putih atau krem hangat.
- Gunakan `#FFEDD5` dengan teks `#431407` untuk panel sorotan, CTA, dan status navigasi aktif.
- Gunakan `#0F4C81` hanya untuk ring `focus-visible` agar fokus keyboard tetap menonjol di atas warna oranye.
- Simpan warna sebagai token semantik di `src/styles/global.css`, bukan nilai terpisah per komponen.
