# convert-to-json — paket portabel

Skill untuk Codex yang mengubah sumber belajar menjadi JSON halaman Brain Academy Bahan Ajar UTBK. Ini bukan konverter JSON umum. Paket berisi skema/referensi dan validator opsional; tidak menyertakan proyek web atau sumber belajar milik pembuat.

## Instalasi yang disarankan

1. Ekstrak ZIP. Di dalamnya ada folder `convert-to-json` dan panduan ini.
2. Buka Codex lokal yang memiliki akses ke folder hasil ekstraksi.
3. Kirim pesan berikut, lalu ganti placeholder dengan lokasi folder sebenarnya:

   > Pasang skill lokal dari folder `<LOKASI_EKSTRAKSI>/convert-to-json` sebagai skill pribadi di direktori skill pengguna yang didukung instalasi Codex ini. Salin seluruh folder beserta references, scripts, dan agents. Jangan menimpa skill bernama sama yang sudah ada; jika ada, laporkan dulu agar aku memilih penggantian atau pembatalan. Jangan mengubah berkas sumber paket.

4. Pada giliran berikutnya, coba panggil `$convert-to-json`. Jika belum ditemukan, buka percakapan baru; jika perlu, buka ulang aplikasi Codex.

Jangan hanya menyalin `SKILL.md`: berkas referensi diperlukan. Jangan menaruh folder panduan pembungkus sebagai folder skill; folder yang dipasang adalah `convert-to-json` yang langsung berisi `SKILL.md`.

## Alternatif salin manual

Untuk instalasi yang menggunakan direktori `$CODEX_HOME/skills`, salin folder `convert-to-json` ke direktori itu. Jika `CODEX_HOME` tidak diatur, lokasi bawaan installer Codex adalah `~/.codex/skills` (macOS/Linux) atau `%USERPROFILE%\.codex\skills` (Windows). Jika versi Codex menggunakan lokasi skill lain, gunakan metode pemasangan lewat Codex di atas agar mengikuti konfigurasi instalasinya. Jangan menimpa folder yang sudah ada tanpa memeriksa versinya.

Struktur akhir harus seperti ini:

```text
<direktori-skill>/convert-to-json/
  SKILL.md
  agents/openai.yaml
  references/panduan-konversi.md
  scripts/validate-page.mjs
```

## Contoh pemakaian

Lampirkan sumber, lalu kirim:

> Pakai $convert-to-json untuk mengubah PDF terlampir menjadi JSON Latihan Soal, subtes pu. Jangan buat pembahasan baru. Simpan sebagai file .md di folder hasil workspace.

Untuk keluaran chat:

> Pakai $convert-to-json. Konversikan semua kategori yang tersedia. Tampilkan JSON lengkap di chat. Jika ada pembahasan yang belum tersedia, gunakan null tanpa membuat pembahasan baru.

Pertanyaan tentang dugaan kesalahan sumber tetap mengikuti alur skill.

## Lokasi hasil

Ikuti folder hasil yang dipilih pengguna atau lingkungan kerja. Jika belum dipilih, hasil file disimpan di `outputs/hasil-konversi-bahan-ajar/hasil/<nama-sumber>/` relatif terhadap workspace aktif dan di luar proyek web. Jika workspace adalah proyek web, tentukan folder hasil di luar proyek. Output chat saja tidak perlu membuat folder. Skill tidak menulis hasil ke folder instalasinya. Hasil lama tidak ditimpa; gunakan nama bersufiks bila diperlukan.

## Validasi opsional dengan proyek web

Konversi berdasarkan referensi bawaan tidak memerlukan proyek web atau Node.js. Validator proyek memerlukan Node.js yang mendukung modul ES, `structuredClone`, dan `Object.hasOwn`, serta checkout proyek web yang kompatibel. Gunakan Node.js 22 atau lebih baru. Tidak perlu menjalankan server atau memasang dependensi tambahan untuk skrip ini; KaTeX dibaca dari proyek.

Berikan lokasi proyek dalam pesan kepada Codex, atau jalankan di terminal (ganti semua placeholder):

```text
node "<FOLDER_SKILL>/scripts/validate-page.mjs" "<FILE_JSON>" "pu/materi/slug-judul" "<PROYEK_WEB>"
```

`<FOLDER_SKILL>` adalah folder yang berisi `SKILL.md`; semua contoh perintah memakai path sebenarnya, bukan placeholder literal. Path relatif dipahami dari direktori kerja terminal. Tanda kutip diperlukan untuk path dengan spasi. Gunakan ID yang sesuai kategori dan subtes JSON.

Alternatif konfigurasi terminal:

macOS/Linux:

```sh
export BAHAN_AJAR_PROJECT="/lokasi/proyek web"
node "/lokasi/skill/convert-to-json/scripts/validate-page.mjs" "/lokasi/hasil/halaman.json" "pu/materi/slug-judul"
```

Windows PowerShell:

```powershell
$env:BAHAN_AJAR_PROJECT = 'C:\lokasi\proyek web'
node 'C:\lokasi\skill\convert-to-json\scripts\validate-page.mjs' 'C:\lokasi\hasil\halaman.json' 'pu/materi/slug-judul'
```

Argumen proyek eksplisit mengesampingkan variabel lingkungan. Validator membaca berkas proyek berikut tanpa menjalankan server atau menyimpan konten:

- `server.mjs`
- `assets/js/catalog.js`
- `assets/js/formatting.js`
- `pages/admin/document.js`
- `pages/admin/script.js`
- `assets/vendor/katex/katex.min.js`
- `.data/page-aliases.json` bila tersedia, serta aset lokal yang dirujuk JSON.

Proyek dengan struktur atau implementasi berbeda dapat memerlukan penyesuaian validator. Tanpa proyek, skill tetap memakai skema referensi dan parser JSON yang tersedia, lalu menyatakan bahwa validasi proyek/aset/KaTeX melalui skrip belum dijalankan. Lolos validator tidak menjamin akurasi isi atau keberhasilan impor online.

## Impor dan berbagi

Pengguna mengimpor JSON dan mengunggah gambar sendiri. Skill tidak memasang konten ke laman, membuat slot, mengunggah ke Supabase, atau menerbitkan hasil. Gambar esensial tanpa src unggahan yang sah tetap dilaporkan sebagai bagian tertahan.

Untuk membagikan lewat GitHub, unggah folder `convert-to-json` lengkap. Panduan ini dapat diletakkan di root repository. Setelah tersedia, penerima dapat mengirim ke Codex:

```text
$skill-installer install https://github.com/damar009/convert-to-json-skill/tree/main/convert-to-json
```

Ganti URL dengan lokasi repository sebenarnya. Repository privat memerlukan akses penerima. Repository distribusi: https://github.com/damar009/convert-to-json-skill.

Referensi instalasi: https://github.com/openai/skills/blob/main/skills/.system/skill-installer/SKILL.md
