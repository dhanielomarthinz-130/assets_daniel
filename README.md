# Asset Daniel

Ikon berwarna dan favicon Logo D untuk semua sistem. Tidak butuh internet atau library lain.

Buka `index.html` untuk melihat, mencari, menyalin kode, dan mengunduh satu per satu.

## Isi

- `asset-daniel-imsula.css`: semua ikon dalam satu file
- `asset-daniel-imsula.js`: opsional, mengubah ikon Google Material Symbols yang sudah ada menjadi ikon berwarna
- `favicon/`: Logo D (SVG, ICO, PNG 16/32/192/512, ikon iPhone)
- `svg/`, `png/64/`, `png/256/`: file satuan, PNG latar transparan untuk Excel, Word, PowerPoint
- `src/`: sumber gambar dan skrip pembuatnya

## Pakai ikon

```html
<link rel="stylesheet" href="asset-daniel-imsula/asset-daniel-imsula.css">

<i class="ad ad-save"></i> Simpan
<i class="ad ad-delete" style="font-size:32px"></i>
```

Ukuran mengikuti `font-size` (bawaan 20px). Tombol yang isinya ikon saja perlu keterangan: `<button aria-label="Hapus"><i class="ad ad-delete"></i></button>`

## Sistem yang sudah memakai Material Symbols

Cukup tambahkan dua baris ini di `<head>`. `<span class="material-symbols-outlined">save</span>` otomatis berwarna.

```html
<link rel="stylesheet" href="asset-daniel-imsula/asset-daniel-imsula.css">
<script src="asset-daniel-imsula/asset-daniel-imsula.js"></script>
```

- Di tombol atau latar gelap, ikon tetap satu warna supaya terbaca.
- Nama yang belum ada gambarnya tetap memakai ikon Material.
- Kelas ikonnya bukan `material-symbols-outlined`? Tambahkan misalnya `data-class=".ms"` di tag script.
- `data-skip=".kelas"` di tag script: bagian yang tidak boleh diubah. `data-force=".kelas"`: selalu berwarna.

## Pakai favicon Logo D

```html
<link rel="icon" type="image/svg+xml" href="asset-daniel-imsula/favicon/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="asset-daniel-imsula/favicon/favicon-32.png">
<link rel="shortcut icon" href="asset-daniel-imsula/favicon/favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="asset-daniel-imsula/favicon/apple-touch-icon.png">
```

## Tambah ikon

Tambahkan gambar di objek `COLOR` pada `src/icons.js` (atau `EXTRA` kalau hanya dipakai lewat kelas `.ad-nama`, seperti ikon status, panah, dan export Excel/PDF), lalu jalankan `node src/build.js`. PNG tidak ikut dibuat ulang; unduh dari `index.html`.
