# convert-to-json

Skill Codex portabel untuk mengubah sumber belajar menjadi JSON halaman Brain Academy Bahan Ajar UTBK.

## Install langsung dari GitHub

Kirim pesan berikut di Codex:

```text
$skill-installer install https://github.com/damar009/convert-to-json-skill/tree/main/convert-to-json
```

Setelah terpasang, panggil pada giliran berikutnya:

```text
Pakai $convert-to-json untuk mengubah PDF terlampir menjadi JSON Latihan Soal, subtes pu. Jangan buat pembahasan baru. Simpan hasil sebagai file .md di folder hasil workspace.
```

Lihat [panduan instalasi dan konfigurasi](PANDUAN-INSTALASI.md) untuk pemasangan lokal, lokasi hasil, dan validator proyek opsional.

## Isi paket

- `convert-to-json/SKILL.md`: instruksi skill.
- `convert-to-json/references/panduan-konversi.md`: skema dan aturan konversi.
- `convert-to-json/scripts/validate-page.mjs`: validator opsional, memerlukan Node.js dan proyek web yang kompatibel.
- `convert-to-json/agents/openai.yaml`: metadata antarmuka.

Konversi berdasarkan referensi bawaan tidak memerlukan proyek web. Validasi proyek lengkap hanya dijalankan jika proyek tersedia. Impor JSON dan unggah gambar ke web dilakukan pengguna secara manual.
