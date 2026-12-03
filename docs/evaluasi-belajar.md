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
- **Batas atas arena:** lompatan dengan puncak di atas y = 8 terbang keluar layar lalu kena damage jatuh (PR #30).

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

### 2026-12-03 · PR #30 · Damage jatuh untuk lompatan terlalu tinggi

**Perubahan:** lompatan (kelas pedang, bukan gali, bukan tembakan kelas jauh) yang puncaknya di atas **y = 8** tidak lagi dihentikan panah susulan. Petualang terbang keluar layar mengikuti fungsinya (panah merah di tepi atas menunjukkan tingginya), jatuh bebas setelah melewati titik mendarat, lalu terkena damage jatuh sebesar damage serangan musuh itu. Kolom rumus memberi peringatan "puncaknya lebih tinggi dari batas arena y = 8" saat siswa mengetik. Umpan balik: "Jatuh keras!" + puncak lintasan siswa + puncak yang seharusnya. Batas y = 8 sengaja tetap (bukan tepi layar) supaya adil antarperangkat; garis "batas langit" hanya tergambar bila layar cukup tinggi untuk memperlihatkannya.

| Dimensi | Prediksi (briefing sebelum kode) | Hasil | Status |
|---|---|---|---|
| Ide kunci | Menguatkan: L1 \|a\| terlalu besar = terlalu tinggi; L3 puncak (h, k) punya akibat langsung. Lintasan benar tidak pernah kena aturan. | Puncak lintasan aman semua musuh: L1 maks 5,5, L2 4,5, L3 4,5 (termasuk serangan amukan), jauh di bawah 8. Umpan balik menyebut puncak siswa dan puncak yang benar, misalnya (4, 27) vs y = 2,25. | ✅ (bagian kode); efek ke siswa ⏳ |
| Beban kognitif | Naik sedikit: satu aturan baru, tetapi terlihat langsung. | Ditambah peringatan saat mengetik, jadi siswa tahu sebelum melompat. Angka 8 tidak terlihat di grid (grid sampai 7) di ponsel dan papan pintar; hanya disebut di teks. | ⚠️ |
| QTE | Tidak berubah. | QTE lompat sama; nilai SEMPURNA tetap muncul walau lompatannya terlalu tinggi. | ✅ |
| Motivasi/alur | Umpan balik lebih jelas, hukuman tidak bertambah. | Damage jatuh = damage serangan musuh (−25 Goblin Pemanah, −22 Kelelawar Gua), tidak dobel. Giliran salah lebih lama ≈0,5–1,5 dtk karena animasi jatuh (makin tinggi makin lama). | ✅ |
| Siswa lemah vs kuat | Lemah terbantu karena penyebab disebut; kuat tidak berubah. | Belum ada data siswa. | ⏳ |
| Perangkat | Tepi atas sudah diukur; panah penanda harus terbaca di ponsel. | Tepi atas: y ≈ 7,9 di 360×670, 740×300, 1366×768 (papan), 1280×700. Panah + label "y = 10,7" terbaca di 1366×768; di 360×670 label menempel ke bilah nyawa (masih terbaca, sempit). | ⚠️ |

**Risiko yang perlu dipantau:** siswa sengaja melompat tinggi demi animasi terbang (hitung berapa yang mengulang lompatan tinggi > 1 kali); peringatan saat mengetik bisa membuat siswa mengoreksi tanpa menghitung puncak.
**Cara mengukur berikutnya:** saat uji kelas, catat berapa siswa yang memperbaiki \|a\| atau k pada percobaan berikutnya setelah "Jatuh keras!"; uji label panah di vivo Y21 asli.
**Pelajaran untuk kerangka:** ukur dulu batas tampilan di tiap perangkat sebelum membuat aturan "di luar layar"; aturan berbasis layar harus memakai angka dunia yang tetap supaya adil di ponsel dan papan pintar.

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

- Aturan yang bergantung pada "tepi layar" harus memakai koordinat dunia tetap (misalnya batas y = 8), karena tepi atas arena berbeda per perangkat (≈7,9 di ponsel dan papan pintar). *(PR #30)*
- Perubahan alur yang mengganti isi panel tetap perlu cek perangkat (vivo Y21 dan Smartboard). *(PR #28)*
- Evaluasi monster (2026-12-02): lintasan kembar dan a ≈ −0,5 di semua musuh membuat matematika tidak naik level; selalu cek koefisien saat menambah soal.
- Kesalahan yang mahal (reset bos penuh, ritual) paling berisiko bagi siswa lemah; setiap perubahan yang menambah hukuman perlu jalan keluar. Ritual bertingkat dan checkpoint bos sudah diterapkan (2026-12-03).
- Untuk perubahan hukuman/nyawa: hitung kerusakan bersih per giliran untuk 0–4 jawaban benar sebelum dan sesudah. *(ritual bertingkat)*
