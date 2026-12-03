# Evaluasi cara siswa belajar

Kerangka ini dipakai **sebelum dan sesudah setiap perubahan game**. Tujuannya: memprediksi efek perubahan terhadap pengalaman belajar siswa, lalu mencatat apakah prediksi itu terbukti, supaya kerangka ini makin tajam dari waktu ke waktu.

## Alur kerja (wajib untuk setiap perubahan)

1. **Baca** berkas ini, terutama dimensi dan log terbaru.
2. **Posting briefing** di thread sebelum mengubah kode, memakai [templat briefing](#templat-briefing). Singkat: 6–10 baris.
3. **Kerjakan** perubahan. Saat menguji, kumpulkan bukti yang disebut di "Cara mengukur".
4. **Catat hasil** di [log](#log-prediksi-vs-hasil): untuk tiap prediksi tulis ✅ terbukti, ⚠️ sebagian, ❌ meleset, atau ⏳ belum bisa diukur (misalnya butuh siswa sungguhan). Masukkan entri log dalam PR yang sama.
5. **Perbarui kerangka** bila ada pelajaran baru: risiko yang berulang, ukuran yang ternyata tidak berguna, atau dimensi yang terlewat. Tulis di bagian [Pelajaran](#pelajaran-yang-sudah-terkumpul).

Perubahan murni teknis (perbaikan bug tanpa efek terlihat, refaktor) cukup briefing satu baris: "Tidak mengubah pengalaman siswa karena …".

## Kondisi game sekarang (acuan)

Ringkasan per 2026-12-03 (setelah PR #28). Perbarui bila alur besar berubah.

- **Alur:** Tutorial Jejak Parabola → L1 Hutan Perbatasan (Goblin Pemanah, Dukun, Pemburu, Kepala Goblin) → L2 Sarang Kobold (Prajurit, Pemanah, Raja Kobold) → L3 Puncak Griffin (Kelelawar, Gargoyle, Griffin). Final (Wyvern/Ren, bentuk umum) belum ada di game.
- **Kelas pedang** (awal): fungsi kuadrat untuk **menghindar** (lompat parabola melewati titik-titik, atau gali terowongan untuk serangan area), lalu **QTE tebas** 4 soal hitung cepat untuk menyerang.
- **Kelas jauh** (busur/tongkat, terbuka setelah Griffin): **QTE hindar** 3 soal → **tulis fungsi** lintasan proyektil dari tangan (x₀, y₀ + 1) ke sasaran (akar di kaki musuh darat, atau titik indikator musuh terbang) → QTE tembak. Saat bos memakai skill area, kelas jauh menggali seperti pedang lalu serangan kejutan (PR #28).
- **QTE hitung cepat:** bilangan negatif, satu soal per operasi + − × :, angka naik per level (L1 × sampai 5, L2 sampai 9, L3 sampai 12). Sengaja bukan soal kuadrat.
- **Dukungan:** 3 petunjuk bertahap per serangan (petunjuk 1 memuat kalimat ide kunci), kartu "Ide kunci level ini", umpan balik meleset (nilai fungsi di x sasaran, arah musuh menghindar), mode santai, pratinjau guru `?pratinjau=1`.
- **Hukuman:** ritual pemulihan bos (pedang) **bertingkat**: tiap jawaban benar mengurangi pemulihan (Kepala Goblin 0/1/2 benar = +12/+8/+4, 3 benar patah). **Checkpoint bos** tiap level di 50% (Raja Kobold dan Griffin: awal amukan/mengudara; Kepala Goblin: 50% nyawa); tumbang sebelum checkpoint tetap reset penuh, musuh biasa reset penuh.

## Dimensi yang dinilai

Setiap briefing menyentuh dimensi yang relevan saja. Dimensi yang tidak tersentuh boleh ditulis "tidak berubah".

### 1. Pemahaman ide kunci per level

| Level | Ide kunci | Bukti siswa memahaminya |
|---|---|---|
| Tutorial | Membaca bentuk puncak, akar, umum | Bintang tutorial, jumlah percobaan per soal |
| L1 | Koefisien **a**: tanda = arah buka, besar = lebar | Bisa membalik tanda a (Dukun: bukit ↔ lembah dengan titik sama), memilih a sesuai lebar |
| L2 | **Akar dan sumbu simetri** (termasuk akar negatif, kuadran II) | Menulis y = a(x − p)(x − q) langsung dari dua akar; puncak di tengah akar |
| L3 | **Puncak (h, k) dan nilai maksimum**; pijakan di lereng | Menulis y = a(x − h)² + k; mencari a dari satu titik lain |
| Final | Bentuk umum y = ax² + bx + c | (belum ada) |

Pertanyaan: apakah perubahan membuat siswa **lebih sering memakai ide kunci level itu**, atau justru bisa menang tanpa memikirkannya (tebak-tebakan, menyalin contoh, mengandalkan petunjuk 3)? Apakah ada fungsi lintasan kembar yang membuat soal terasa diulang?

### 2. Beban kognitif

- Berapa hal baru yang harus diingat sekaligus (aturan, istilah, tombol, titik di layar)?
- Apakah informasi yang dibutuhkan terlihat di layar saat dibutuhkan, atau harus diingat dari layar sebelumnya?
- Apakah aturan pedang dan kelas jauh mudah dibedakan (siapa pakai fungsi untuk apa)?
- Istilah: pakai istilah yang sudah disepakati (titik pijak/pijakan, bukan titik tolak; istilah lore dalam bahasa Inggris, nama tempat Indonesia).

### 3. QTE hitung cepat (bilangan negatif, + − × :)

- Waktu cukup untuk siswa lemah? (`tambahanWaktu`, mode santai)
- Aturan tanda kali/bagi dilatih, bukan hanya tambah/kurang?
- Pengecoh masuk akal (kesalahan tanda yang umum), pembahasan muncul saat salah?
- Berapa soal QTE per giliran, dan apakah porsinya masih seimbang dengan soal fungsi?

### 4. Motivasi dan alur

- Apakah ada umpan balik yang terasa adil dan langsung (kenapa meleset, arah perbaikan)?
- Seberapa mahal kesalahan: berapa langkah/soal yang harus diulang setelah salah?
- Apakah ada rasa kemajuan (buka kelas baru, bos baru, lore Path Stone)?
- Apakah perubahan memperpanjang waktu satu giliran? Target satu pertemuan kelas tetap realistis?

### 5. Siswa lemah vs kuat

| | Siswa lemah | Siswa kuat |
|---|---|---|
| Risiko umum | Tumbang berulang, reset bos, menyerah; bergantung petunjuk 3 | Bosan, tidak ada tantangan baru, menang dengan pola yang sama |
| Yang dicek | Jalan keluar saat buntu (petunjuk, mode santai, kerusakan kecil saat salah) | Ada variasi/kejutan yang memaksa berpikir (titik bergeser, kuadran II, pecahan) |

### 6. Perangkat

| Perangkat | Kondisi | Yang dicek |
|---|---|---|
| **vivo Y21** (ponsel siswa/guru) | 360×800 CSS (≈360×670 dengan bilah Chrome), Android 12, kelas bawah, sentuh | Tanpa gulir, tombol ≥40 px, teks terbaca, ±60 fps dengan CPU 6× lambat, label KETUK! |
| **Smartboard Hisense 75"** (kelas) | 4K, Android 13, mode papan pintar lebar 1366, multi-touch | Terbaca dari bangku belakang, tombol angka di `#keys`, papan ketik Android tidak menutupi, siswa maju bergantian |
| iPad / Mac | Safari, tanpa scroll | Tata letak di 1180×740, 1024×680, 820×1080, 768×940, 1440×790, 1280×700 |

## Templat briefing

Salin ke thread sebelum mulai bekerja:

```
Briefing evaluasi belajar: <nama perubahan>
Perubahan: <apa yang berubah bagi siswa, 1–2 kalimat>
Ide kunci: <level + efek ke ide kunci: menguatkan / netral / mengaburkan>
Prediksi efek:
- Beban kognitif: <naik/turun/sama + alasan>
- QTE: <…>
- Motivasi/alur: <…>
- Siswa lemah: <…> · Siswa kuat: <…>
- Perangkat (vivo Y21 / Smartboard): <…>
Risiko: <1–3 risiko paling mungkin>
Cara mengukur: <uji otomatis/tangkapan layar yang dibuat sekarang> + <yang perlu dicek bersama siswa: pengamatan kelas, jumlah percobaan, waktu per giliran>
```

Ukuran yang bisa dipakai tanpa siswa: playthrough otomatis (Playwright), hitung jumlah soal/langkah per giliran, waktu giliran sempurna vs satu kesalahan, tangkapan layar di 360×670 dan 1366×768, analisis koefisien (lintasan kembar, rentang a). Ukuran dengan siswa: pengamatan guru, jumlah percobaan per serangan, petunjuk yang dibuka, berapa siswa menyelesaikan level dalam satu pertemuan, komentar siswa.

## Log prediksi vs hasil

Entri terbaru di atas. Status: ✅ terbukti · ⚠️ sebagian · ❌ meleset · ⏳ belum bisa diukur.

### 2026-12-03 · Ritual pemulihan bertingkat + checkpoint bos tiap level

**Perubahan:** (1) ritual pemulihan bos tidak lagi "semua atau tidak sama sekali": pulih = jumlah × (3 − benar)/3, segel menampilkan "pulih +N". (2) Checkpoint bos: Raja Kobold dan Griffin di awal amukan/mengudara (50%), Kepala Goblin di 50% nyawa; penanda emas di bar nyawa, toast "Checkpoint!" saat tercapai, layar tumbang menyebut nyawa bos saat lanjut. Saran dari dok Evaluasi Skill Monster (prioritas 1). Bacaan checkpoint Kepala Goblin (tidak punya fase) = 50% nyawa.

| Dimensi | Prediksi | Hasil | Status |
|---|---|---|---|
| Ide kunci | Netral: soal fungsi dan QTE tidak berubah. | Tidak ada soal/lintasan yang diubah. | ✅ |
| Beban kognitif | Sama: hanya satu angka baru di segel ("pulih +N"). | Teks segel muat di 360×670 dan 1366×768 (tangkapan layar). Apakah siswa membaca angkanya: belum diamati. | ⚠️ |
| QTE | Setiap jawaban benar kini berarti (dulu benar ke-1 dan ke-2 tidak mengurangi pemulihan). | Diuji Kepala Goblin: 0/1/2/3 benar → pulih +12/+8/+4/0, angka segel turun tiap jawaban benar. | ✅ |
| Motivasi/alur | Naik: siswa 2/4 maju ±14 bersih per giliran (dulu 6); Kepala Goblin dari ±25 giliran jadi ±11. Kesalahan setelah checkpoint hanya mengulang separuh bos. | Hitungan mesin (6/benar + 6 serangan balik − pulih, tanpa Inferno): 1/4 benar 0 → 4 bersih, 2/4 6 → 14, 3/4 tetap 24. Tumbang setelah checkpoint: Kepala Goblin lanjut 75/150, Raja Kobold 80/160 dan Griffin 90/180 di awal amukan/mengudara (playthrough otomatis). Rasa adil: belum diamati. | ⚠️ |
| Siswa lemah vs kuat | Lemah terbantu paling besar (dulu 1/4 benar tidak pernah bisa mengalahkan bos). Kuat hampir tidak berubah (3/4 tetap mematahkan ritual). | Sesuai hitungan di atas. Data kelas belum ada. | ⏳ |
| Perangkat | Tidak berubah selain teks segel dan penanda 3 px di bar nyawa. | Tangkapan layar 360×670 dan 1366×768: segel dan penanda terlihat, tidak ada error konsol. | ✅ |

**Risiko yang perlu dipantau:** bos terasa terlalu mudah sehingga hitung cepat bilangan negatif tidak dilatih cukup lama; siswa sengaja tumbang setelah checkpoint untuk memulihkan nyawa penuh; checkpoint Kepala Goblin membuat Inferno muncul dua kali.
**Cara mengukur berikutnya:** saat uji kelas, catat jumlah giliran sampai bos L1 kalah dan berapa siswa yang menyelesaikan bos dalam satu pertemuan (bandingkan dengan target ±10 giliran); hitung berapa kali siswa tumbang setelah checkpoint.
**Pelajaran untuk kerangka:** hitungan kerusakan per giliran (benar 0–4) adalah ukuran cepat tanpa siswa untuk setiap perubahan hukuman; pakai lagi untuk perubahan nyawa bos.

### 2026-12-03 · PR #28 · Kelas jauh menggali saat skill area bos (retrospektif)

**Perubahan:** saat bos memakai serangan area (`jenis: 'gali'`: Dukun, Kepala Goblin, Raja Kobold, Gargoyle, Griffin), pemanah/penyihir tidak lagi membidik, tetapi menggali terowongan seperti pedang (fungsi terowongan + QTE gali), lalu muncul dengan serangan kejutan dan menembak dengan 4 soal QTE serang.

*Prediksi ditulis setelah perubahan selesai, jadi entri ini contoh format, bukan prediksi yang diuji secara adil.*

| Dimensi | Prediksi | Hasil | Status |
|---|---|---|---|
| Ide kunci | Menguatkan: soal gali bos tetap melatih ide kunci level (L1 tanda a lembah vs bukit, L2 bentuk akar, L3 bentuk puncak). Kelas jauh kini juga berlatih "tetap di bawah batas", bukan hanya "melewati sasaran". | Soal terowongan sama persis dengan kelas pedang; diuji di Raja Kobold dan Gargoyle. Belum ada data siswa. | ⚠️ |
| Beban kognitif | Naik sedikit: siswa kelas jauh harus berganti aturan di tengah pertarungan (bidik dari tangan ↔ gali tanpa titik tangan). Tertolong karena aturan gali sudah dikenal dari kelas pedang (kelas jauh baru terbuka setelah Griffin). | Panel "Cara bertarung" dan label panel berganti otomatis (`jauhTembak()`). Apakah siswa bingung titik tangan hilang: belum diamati. | ⏳ |
| QTE | Porsi QTE giliran gali naik: 4 soal serang (bukan 3 hindar). Seimbang dengan pedang. | Sesuai rancangan: gali → kejutan → 4 soal tembak. | ✅ |
| Motivasi/alur | Naik: serangan kejutan dari bawah tanah terasa sebagai hadiah, variasi giliran mengurangi kebosanan kelas jauh. | Kejutan −8/−10 tampil, alur penuh L2 berjalan tanpa error. Rasa "seru" belum diamati. | ⏳ |
| Siswa lemah vs kuat | Lemah: tidak lebih sulit karena gali sudah dikuasai di pedang; terowongan salah = terkena lalu kembali ke rencana (tidak reset). Kuat: variasi kecil saja, tantangan matematika tidak naik. | Terowongan salah → terkena dan kembali ke rencana (diuji). | ⚠️ |
| Perangkat | Tidak berubah: memakai UI gali yang sudah ada. | Tidak diuji ulang di 360×670 / 1366×768 untuk PR ini. | ⏳ |

**Risiko yang perlu dipantau:** siswa kelas jauh lupa bahwa titik tangan tidak berlaku saat menggali; 4 soal QTE setelah gali membuat giliran bos lebih panjang daripada giliran tembak biasa.
**Cara mengukur berikutnya:** playthrough Raja Kobold kelas jauh di 360×670 dan 1366×768 (tangkapan layar panel saat berganti aturan); saat uji kelas, hitung berapa siswa yang memasukkan titik tangan pada soal gali.
**Pelajaran untuk kerangka:** uji perangkat sering terlewat untuk perubahan "hanya alur"; masukkan cek 360×670 dan 1366×768 ke setiap perubahan yang mengganti isi panel.

## Pelajaran yang sudah terkumpul

- Perubahan alur yang mengganti isi panel tetap perlu cek perangkat (vivo Y21 dan Smartboard). *(PR #28)*
- Evaluasi monster (2026-12-02): lintasan kembar dan a ≈ −0,5 di semua musuh membuat matematika tidak naik level; selalu cek koefisien saat menambah soal.
- Kesalahan yang mahal (reset bos penuh, ritual) paling berisiko bagi siswa lemah; setiap perubahan yang menambah hukuman perlu jalan keluar. Ritual bertingkat dan checkpoint bos sudah diterapkan (2026-12-03).
- Untuk perubahan hukuman/nyawa: hitung kerusakan bersih per giliran untuk 0–4 jawaban benar sebelum dan sesudah. *(ritual bertingkat)*
