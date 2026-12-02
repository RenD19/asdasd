# Serangan Goblin

Pertarungan melawan **Goblin Pemanah** dan **Goblin Dukun**. Setiap serangan musuh hanya punya satu lintasan aman.

1. **Hitung lompatan.** Titik tolak, titik mendarat, dan titik aman ditandai di sumbu. Siswa menulis fungsi kuadrat yang melewati semua titik itu (bentuk puncak, bentuk akar, lalu bentuk umum).
2. **QTE lompat.** Tekan Spasi/Enter/tombol LOMPAT saat lingkaran emas menyentuh lingkaran putih. Lintasan salah = terkena proyektil di titik pertama lintasan menyimpang, disertai umpan balik spesifik. Lintasan benar tapi waktu meleset = terserempet (−10).
3. **QTE tebas.** Jawab 4 soal pilihan ganda penjumlahan/pengurangan bilangan negatif (tombol 1–4 atau klik) sebelum waktu habis. Pengecoh berasal dari kesalahan tanda yang umum (hasil bertanda terbalik, salah mengubah operasi, menjumlah nilai mutlak). Jawaban salah menampilkan pembahasan singkat. Tiap jawaban benar = satu tebasan, dan goblin terdorong mundur lalu berjalan kembali ke posisinya.

Ada 3 petunjuk bertingkat per serangan, mode santai (waktu QTE lebih panjang), dan catatan pertarungan yang bisa disalin di akhir.

Sprite (goblin, proyektil, aksi lompat/tebas petualang) dibuat dari skrip Python di folder proyek `musuh-goblin/` dan disematkan sebagai atlas base64 di `index.html`.
