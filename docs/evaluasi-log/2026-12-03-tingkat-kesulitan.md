# Log evaluasi belajar · 2026-12-03 · Tingkat kesulitan Mudah / Normal / Sulit

*Entri ini ditulis terpisah karena `docs/evaluasi-belajar.md` belum ada di `main` (PR #29). Setelah PR #29 masuk, pindahkan isi ini ke bagian "Log prediksi vs hasil" (paling atas) dan hapus berkas ini.*

**Perubahan:** pilihan Kesulitan di kepala layar Serangan Goblin.
- **Mudah:** tanpa mengetik. Slider untuk parameter bentuk soal (puncak a, h, k; akar a, x₁, x₂; umum a, b, c), tombol −/+, rumus tampil hidup. Level 1 hanya a. Bantuan memudar: setelah 2 serangan berhasil dengan slider, serangan berikutnya diketik sendiri (2 kali meleset → slider kembali). Musuh kalah tanpa petunjuk → tombol "Naik ke Normal".
- **Normal:** tidak berubah.
- **Sulit:** lintasan tidak digambar saat merencanakan dan saat QTE; tampil saat melompat/menembak, lalu jejak percobaan terakhir (merah) tetap terlihat sampai fungsinya diubah. Petunjuk hanya 1.
- Kunci guru `?kesulitan=mudah|normal|sulit` (tersimpan di perangkat, `?kesulitan=bebas` membuka). Waktu QTE tetap lewat Mode santai.

Briefing (desain) diposting di thread sebelum mengode; desain slider a, b, c dari pengguna diganti menjadi slider per bentuk ide kunci atas persetujuan pengguna.

| Dimensi | Prediksi | Hasil | Status |
|---|---|---|---|
| Ide kunci | Mudah: menguatkan bila slider mengikuti bentuk ide kunci (L1 a; L2 akar; L3 puncak), bukan a, b, c. Sulit: menguatkan, siswa wajib menghitung dari titik. | Slider mengikuti `Kc.kind`; L1 hanya a (letak tetap). Diuji: nilai benar tiap parameter selalu ada di daftar slider dan menghasilkan koefisien yang sama persis dengan soal (L1, L2, L3, kelas jauh terbang dan darat). Apakah siswa memakai ide kunci atau sekadar menggeser: belum diamati. | ⚠️ |
| Beban kognitif | Mudah turun (tanpa sintaks). Sulit naik (membayangkan grafik). | Mudah: 3 slider + rumus hidup di satu panel. Sulit: catatan mode di atas kolom fungsi menjelaskan kenapa lintasan tidak tampil. | ⏳ |
| QTE | Tidak berubah; waktu tetap lewat Mode santai. | Kode QTE tidak disentuh. | ✅ |
| Motivasi/alur | Mudah memberi rasa berhasil cepat; Sulit berisiko frustrasi, dikurangi oleh lintasan setelah melompat dan jejak percobaan terakhir. | Jejak merah tampil setelah meleset dan hilang saat fungsi diubah (tangkapan layar 1366×768). Rasa adil: belum diamati. | ⏳ |
| Siswa lemah vs kuat | Lemah: Mudah sebagai pintu masuk, risiko bersembunyi dikurangi bantuan memudar. Kuat: Sulit memberi tantangan. | Playthrough otomatis L1 Mudah: serangan 1–2 slider, serangan 3 wajib mengetik, serangan 4 slider kembali. | ⚠️ |
| Perangkat | Slider di vivo Y21 sulit tepat tanpa −/+; Smartboard cocok untuk demo slider. | Tangkapan layar 360×670: slider + tombol −/+ 40 px muat; pilihan kesulitan satu baris dengan Mode santai (keterangan santai disembunyikan di ≤640 px). 1366×768 (lebar mode papan pintar): panel kanan muat tanpa gulir. Smartboard sungguhan belum dicoba. | ⚠️ |

**Risiko yang perlu dipantau:** semua siswa memilih Mudah (guru bisa mengunci); slider a kelas jauh memuat pecahan seperti −5/32 yang mungkin membingungkan; Sulit membuat bos lebih lama karena lebih sering meleset (ritual/reset).
**Cara mengukur berikutnya:** saat uji kelas, catat kesulitan yang dipilih tiap siswa, jumlah percobaan per serangan per kesulitan, berapa siswa menekan "Naik ke Normal", dan berapa giliran mengetik di Mudah yang berhasil pada percobaan pertama (catatan pertarungan kini menyebut jumlah lintasan slider/diketik/tanpa grafik).
**Pelajaran untuk kerangka:** untuk fitur yang mengganti cara menjawab, uji bahwa jawaban benar *bisa dicapai* lewat kontrol baru di semua bentuk soal (pecahan, cermin kiri, kelas jauh), bukan hanya bahwa UI-nya tampil.
