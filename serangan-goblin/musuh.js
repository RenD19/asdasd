/* =====================================================================
   DAFTAR MUSUH · Serangan Goblin
   ---------------------------------------------------------------------
   Untuk menambah musuh baru, salin salah satu blok MUSUH.push({...})
   di bawah, ubah isinya, lalu buka index.html. Hanya berkas ini yang
   perlu diubah. Panduan lengkap: README.md di folder ini.

   Yang WAJIB diisi untuk tiap musuh: id, nama, serangan.
   Yang WAJIB untuk tiap serangan: bentuk dan titik (minimal 3 titik).
   Sisanya punya nilai bawaan dan boleh dihapus.

   Koefisien parabola, petunjuk, dan proyektil dihitung otomatis dari
   titik-titiknya. Kalau ada yang tidak cocok (misalnya titik tidak
   segaris parabola, atau parabola terbuka ke atas), game menampilkan
   kotak peringatan di bawah arena dan melewati serangan itu.
   ===================================================================== */
window.MUSUH = [];

MUSUH.push({
  id: 'pemanah',
  nama: 'Goblin Pemanah',
  deskripsi: 'Bersembunyi di balik semak dan menembakkan hujan panah. Panahnya lurus dan cepat.',
  nyawa: 90,                 // nyawa musuh
  kerusakan: 25,             // nyawa petualang yang hilang saat terkena
  waktuSoal: 8.8,            // detik per soal QTE bilangan negatif
  proyektil: 'panah',        // 'panah' | 'bola' | 'gelombang' | 'api'
  titikTembak: [-0.7, 1.05], // asal proyektil, relatif terhadap kaki musuh (satuan sumbu)
  warnaPercikan: '#f1e3c6',
  sprite: 'pemanah',         // sprite bawaan: 'pemanah', 'dukun', atau 'kepala' (atau gambar sendiri, lihat contoh di bawah)
  latar: { langit: ['#3b5f6b', '#9cc7b8'], pohon: '#2f5547', tanah: '#4b6b3a' },
  serangan: [
    { judul: 'Tiga panah sekaligus!', bentuk: 'puncak',
      titik: [[0, 0, 'titik tolak (kaki petualang)'], [2, 4, 'puncak lompatan'], [4, 0, 'titik mendarat']],
      proyektil: [['panah', 1, 'bawah'], ['panah', 2, 'atas'], ['panah', 3, 'bawah']],
      petunjuk: ['Puncak lompatan ada di (2, 4). Jadi h = 2 dan k = 4: y = a(x − 2)² + 4.',
                 'Substitusi titik tolak (0, 0): 0 = a(0 − 2)² + 4, sehingga 0 = 4a + 4.',
                 'Selesaikan: a = −1. Tulis fungsi lengkapnya dengan h, k, dan a tadi.'] },
    { judul: 'Panah menyapu rendah dan tinggi', bentuk: 'akar',
      titik: [[0, 0, 'titik tolak'], [6, 0, 'titik mendarat'], [2, 4, 'celah aman di antara panah']],
      proyektil: [['panah', 1.5, 'bawah'], ['panah', 3, 'atas'], ['panah', 4.5, 'bawah']],
      petunjuk: ['Titik tolak dan titik mendarat ada di sumbu x, yaitu x = 0 dan x = 6. Jadi y = a·x(x − 6).',
                 'Substitusi celah aman (2, 4): 4 = a·2·(2 − 6), sehingga 4 = −8a.',
                 'Selesaikan: a = −0,5. Tulis fungsi lengkapnya dalam bentuk akar.'] },
    { judul: 'Lompat ke batu tinggi!', bentuk: 'puncak',
      titik: [[0, 0, 'titik tolak'], [4, 4, 'puncak lompatan'], [6, 3, 'batu pendaratan']],
      proyektil: [['panah', 2, 'bawah'], ['panah', 4, 'atas'], ['panah', 5, 'bawah']],
      petunjuk: ['Puncak lompatan ada di (4, 4): y = a(x − 4)² + 4.',
                 'Substitusi titik tolak (0, 0): 0 = a(0 − 4)² + 4, sehingga 0 = 16a + 4.',
                 'Selesaikan: a = −0,25 (boleh ditulis −1/4). Cek: di x = 6 hasilnya harus y = 3, tepat di batu pendaratan.'] },
  ],
});

MUSUH.push({
  id: 'dukun',
  nama: 'Goblin Dukun',
  deskripsi: 'Merapal bola arwah yang melayang dan gelombang rune yang merayap di tanah.',
  nyawa: 90,
  kerusakan: 30,
  waktuSoal: 7.2,
  proyektil: 'bola',
  titikTembak: [-0.5, 2.0],
  warnaPercikan: '#ecaaff',
  sprite: 'dukun',
  latar: { langit: ['#2a2342', '#6a5a8c'], pohon: '#3a2f58', tanah: '#3f4a3a', bulan: true, bintang: true },
  serangan: [
    { judul: 'Gelombang rune merayap!', bentuk: 'akar',
      titik: [[1, 0, 'titik tolak'], [5, 0, 'titik mendarat'], [2, 3, 'celah aman']],
      proyektil: [['gelombang', 3], ['bola', 3, 'atas'], ['bola', 4, 'bawah']],
      petunjuk: ['Titik tolak dan titik mendarat ada di sumbu x: x = 1 dan x = 5. Jadi y = a(x − 1)(x − 5).',
                 'Substitusi celah aman (2, 3): 3 = a(2 − 1)(2 − 5), sehingga 3 = −3a.',
                 'Selesaikan: a = −1. Tulis fungsi lengkapnya dalam bentuk akar.'] },
    { judul: 'Dari batu ke batu', bentuk: 'umum',
      titik: [[0, 1, 'titik tolak di atas batu'], [2, 5, 'celah aman'], [6, 1, 'batu pendaratan']],
      proyektil: [['bola', 1.5, 'bawah'], ['gelombang', 3], ['bola', 5, 'bawah']],
      petunjuk: ['Titik (0, 1) ada di sumbu y. Saat x = 0 hanya c yang tersisa, jadi c = 1.',
                 'Dari (2, 5): 4a + 2b + 1 = 5, jadi 4a + 2b = 4. Dari (6, 1): 36a + 6b + 1 = 1, jadi 36a + 6b = 0.',
                 'Persamaan kedua memberi b = −6a. Substitusi: 4a − 12a = 4, jadi a = −0,5. Hitung b sendiri.'] },
    { judul: 'Badai arwah terakhir', bentuk: 'umum',
      titik: [[0, 2.5, 'titik tolak di atas batu'], [1, 4, 'celah aman'], [5, 0, 'titik mendarat']],
      proyektil: [['bola', 1, 'atas'], ['bola', 2.5, 'bawah'], ['gelombang', 3], ['bola', 4, 'bawah']],
      petunjuk: ['Titik (0; 2,5) ada di sumbu y, jadi c = 2,5.',
                 'Dari (1, 4): a + b + 2,5 = 4, jadi a + b = 1,5. Dari (5, 0): 25a + 5b + 2,5 = 0, jadi 25a + 5b = −2,5.',
                 'Kalikan persamaan pertama dengan 5 lalu kurangkan: 20a = −10, jadi a = −0,5. Hitung b sendiri.'] },
  ],
});

/* ---------------------------------------------------------------------
   BOS: Kepala Goblin. Contoh fitur lanjutan:
   - jenis: 'gali'  → serangan area yang dihindari dengan menggali terowongan.
     Parabolanya terbuka ke atas (a positif), masuk dan keluar di y = 0.
   - regenerasi     → ritual pemulihan saat petualang menyerang.
   - ultimate       → rapalan besar saat nyawanya tinggal sedikit.
   --------------------------------------------------------------------- */
MUSUH.push({
  id: 'kepala',
  nama: 'Kepala Goblin',
  deskripsi: 'Pemimpin para goblin. Melempar bola api, memanggil badai api yang membakar seluruh permukaan tanah, dan memulihkan diri dengan ritual.',
  nyawa: 150,
  kerusakan: 25,             // kerusakan bola api (serangan lompat)
  waktuSoal: 7.5,
  proyektil: 'api',
  titikTembak: [-0.9, 2.6],
  warnaPercikan: '#ffb347',
  sprite: 'kepala',
  skala: 1.3,                // sprite digambar 1,3 kali lebih besar
  latar: { langit: ['#3a1e22', '#c0623a'], pohon: '#4a2626', tanah: '#5a4030' },
  regenerasi: { jumlah: 12, batasBenar: 3 },   // pulih 12 nyawa kecuali kamu menjawab benar minimal 3 soal
  ultimate: {
    nama: 'Inferno',
    ambangNyawa: 0.3,        // dirapal sekali saat nyawa ≤ 30%
    kerusakan: 45,           // tidak bisa dihindari
    waktuMemilih: 15,        // lama rapalan (detik) sebelum Inferno meledak
    soalBatu: 3, batasBatu: 2, waktuBatu: 2.5,   // lempar batu: 3 soal kilat, benar 2 membatalkan
    kaliSerang: 2,           // paksa menyerang: kerusakan tebasan ×2, lalu tetap terkena Inferno
  },
  serangan: [
    { judul: 'Bola api beruntun', bentuk: 'puncak',
      titik: [[0, 0, 'titik tolak'], [3, 4.5, 'puncak lompatan'], [6, 0, 'titik mendarat']] },
    { judul: 'Badai Api!', jenis: 'gali', kerusakan: 30, bentuk: 'akar',
      titik: [[0, 0, 'lubang masuk'], [6, 0, 'lubang keluar'], [2, -2, 'celah di antara batu']] },
    { judul: 'Bola api dari tebing', bentuk: 'umum',
      titik: [[0, 2, 'titik tolak di atas batu'], [1, 3.5, 'celah aman'], [4, 2, 'batu pendaratan']] },
    { judul: 'Badai Api membara', jenis: 'gali', kerusakan: 30, bentuk: 'puncak',
      titik: [[1, 0, 'lubang masuk'], [3, -3, 'titik terdalam'], [5, 0, 'lubang keluar']] },
  ],
});

/* ---------------------------------------------------------------------
   CONTOH MUSUH BARU (tidak aktif). Ganti aktif: false menjadi true
   untuk mencobanya. Contoh ini memakai gambar sprite sendiri dan
   tidak menulis proyektil maupun petunjuk: keduanya dibuat otomatis.
   --------------------------------------------------------------------- */
MUSUH.push({
  aktif: false,
  id: 'pemburu',
  nama: 'Goblin Pemburu',
  deskripsi: 'Kepala pemburu goblin bertudung merah. Panahnya lebih cepat dan lebih menyakitkan.',
  nyawa: 100,
  kerusakan: 30,
  waktuSoal: 6.5,
  proyektil: 'panah',
  titikTembak: [-0.7, 1.05],
  warnaPercikan: '#ffd0c0',
  // Gambar sendiri: satu baris per animasi, tiap kotak berukuran 'ukuran' piksel, menghadap KIRI.
  // [baris, jumlahFrame], baris dihitung dari 0.
  sprite: { gambar: 'sprite/goblin-pemburu.png', ukuran: 32, diam: [0, 2], serang: [1, 4], kena: [2, 1] },
  latar: { langit: ['#5a3b3b', '#d6a77a'], pohon: '#5b3a2a', tanah: '#5e5434' },
  serangan: [
    { judul: 'Panah fajar', bentuk: 'akar',
      titik: [[0, 0, 'titik tolak'], [4, 0, 'titik mendarat'], [1, 3, 'celah aman']] },
    { judul: 'Lompatan dari tebing', bentuk: 'puncak',
      titik: [[0, 3, 'titik tolak di atas batu'], [2, 4, 'puncak lompatan'], [5, 1.75, 'batu pendaratan']] },
    { judul: 'Hujan panah pemburu', bentuk: 'umum',
      titik: [[0, 0, 'titik tolak'], [1, 2.5, 'celah aman'], [6, 0, 'titik mendarat']] },
  ],
});
