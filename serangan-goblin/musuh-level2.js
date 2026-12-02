/* =====================================================================
   DAFTAR MUSUH · Level 2: Sarang Kobold
   Dimuat oleh index.html?level=2. Formatnya sama dengan musuh.js (Level 1);
   panduan lengkap ada di README.md.

   Fitur yang dipakai di sini:
   - proyektil 'baut' / 'cakar' (dan versi raja 'baut-raja' / 'cakar-raja')
   - sprite.serang2 + serangan[].animasi: 'serang2' → animasi serangan kedua (Raja: busur silang)
   - serangan[].senjata → proyektil untuk serangan itu saja
   - gali: { nama, area, garis, gaya } → teks dan efek serangan gali ('api' | 'baut' | 'cakar')
   ===================================================================== */
window.MUSUH = [];

/* Teks khusus Level 2 (judul, lokasi, panduan "Cara bertarung"). Yang tidak diisi memakai teks Level 1. */
window.TEKS_LEVEL = {
  judul: ['Sarang', 'Kobold'],
  warnaJudul: '#e0a060',
  lokasi: 'Gua Sarang Kobold',
  selesai: 'Sarang kobold takluk',
  caraBertarung: [
    'Kobold bersiap menyerang. Cakar menyapu rendah, baut terbang setinggi kepala. Tulis fungsi kuadrat yang melewati semua titik aman.',
    null,
    null,
  ],
};

MUSUH.push({
  id: 'kobold-prajurit',
  nama: 'Prajurit Kobold',
  deskripsi: 'Kobold berbulu karat dengan sarung cakar besi. Sabetannya melepaskan gelombang cakar yang menyapu dekat tanah.',
  nyawa: 100,
  kerusakan: 25,
  waktuSoal: 8,
  proyektil: 'cakar',
  titikTembak: [-0.8, 0.9],
  warnaPercikan: '#cfefff',
  sprite: { gambar: 'sprite/kobold-prajurit.png', ukuran: 32, diam: [0, 2], serang: [1, 4], kena: [2, 1] },
  latar: { langit: ['#4a3a2c', '#c99a62'], pohon: '#5a3d26', tanah: '#6b4a2e' },
  serangan: [
    { judul: 'Sabetan menyapu tanah', bentuk: 'puncak',
      titik: [[0, 0, 'titik tolak'], [2, 3, 'puncak lompatan'], [4, 0, 'titik mendarat']] },        // y = -0,75(x-2)^2 + 3
    { judul: 'Terkaman cakar', bentuk: 'akar',
      titik: [[0, 0, 'titik tolak'], [5, 0, 'titik mendarat'], [1, 2, 'celah di atas cakar']] },     // y = -0,5x(x-5)
    { judul: 'Cakar ganda', bentuk: 'umum',
      titik: [[0, 1, 'titik tolak di atas batu'], [1, 4, 'celah aman'], [4, 1, 'batu pendaratan']] }, // y = -x^2 + 4x + 1
  ],
});

MUSUH.push({
  id: 'kobold-pemanah',
  nama: 'Pemanah Kobold',
  deskripsi: 'Kobold berbulu kelabu dengan busur silang. Bautnya terbang lurus setinggi kepala, jadi lompatan terlalu tinggi justru berbahaya.',
  nyawa: 100,
  kerusakan: 25,
  waktuSoal: 7.5,
  proyektil: 'baut',
  titikTembak: [-0.9, 0.8],
  warnaPercikan: '#d9f6ff',
  sprite: { gambar: 'sprite/kobold-pemanah.png', ukuran: 32, diam: [0, 2], serang: [1, 4], kena: [2, 1] },
  latar: { langit: ['#2c3a4a', '#8fa6b8'], pohon: '#344656', tanah: '#4e5a4a' },
  serangan: [
    { judul: 'Baut setinggi kepala', bentuk: 'puncak',
      titik: [[0, 0, 'titik tolak'], [3, 2.25, 'puncak di bawah baut'], [6, 0, 'titik mendarat']],  // y = -0,25(x-3)^2 + 2,25
      proyektil: [['baut', 1.5, 'atas'], ['baut', 3, 'atas'], ['baut', 4.5, 'atas']] },
    { judul: 'Baut beruntun', bentuk: 'akar',
      titik: [[1, 0, 'titik tolak'], [5, 0, 'titik mendarat'], [2, 1.5, 'celah di bawah baut']] },   // y = -0,5(x-1)(x-5)
    { judul: 'Tembakan dari menara', bentuk: 'umum',
      titik: [[0, 2, 'titik tolak di atas batu'], [2, 3, 'celah aman'], [5, 0.75, 'batu pendaratan']] }, // y = -0,25x^2 + x + 2
  ],
});

MUSUH.push({
  id: 'kobold-raja',
  nama: 'Raja Kobold',
  deskripsi: 'Penguasa sarang kobold. Bergantian menyabet dengan cakar besi dan menembakkan busur silang, memanggil hujan baut, dan melolong memanggil kawanan.',
  nyawa: 160,
  kerusakan: 28,
  waktuSoal: 7,
  proyektil: 'cakar-raja',
  titikTembak: [-0.9, 1.2],
  warnaPercikan: '#ffc070',
  sprite: { gambar: 'sprite/kobold-raja.png', ukuran: 32, diam: [0, 2], serang: [1, 4], kena: [2, 1], merapal: [3, 2],
            serang2: [4, 4] },     // baris 4: tembakan busur silang
  skala: 1.3,
  latar: { langit: ['#1e1a2c', '#5a4a7a'], pohon: '#2e2640', tanah: '#3e3448', bulan: true, bintang: true },
  gali: { nama: 'hujan baut', area: 'menghujani seluruh permukaan dengan baut atau gelombang cakar', garis: 'batas tembus', gaya: 'baut' },
  regenerasi: { jumlah: 10, batasBenar: 3 },    // "kawanan menjilat luka raja"
  ultimate: {
    nama: 'Lolongan Kawanan',
    ambangNyawa: 0.3, kerusakan: 45, waktuMemilih: 15,
    soalBatu: 3, batasBatu: 2, waktuBatu: 2.5, kaliSerang: 2,
  },
  serangan: [
    { judul: 'Sabetan raja', bentuk: 'puncak', animasi: 'serang', senjata: 'cakar-raja',
      titik: [[0, 0, 'titik tolak'], [3, 4.5, 'puncak lompatan'], [6, 0, 'titik mendarat']] },        // y = -0,5(x-3)^2 + 4,5
    { judul: 'Hujan baut!', jenis: 'gali', kerusakan: 30, bentuk: 'akar', animasi: 'serang2', senjata: 'baut-raja',
      gali: { nama: 'hujan baut', area: 'menghujani seluruh permukaan dengan baut', garis: 'batas tembus baut', gaya: 'baut' },
      titik: [[1, 0, 'lubang masuk'], [6, 0, 'lubang keluar'], [2, -2, 'celah di antara batu']] },   // y = 0,5(x-1)(x-6)
    { judul: 'Baut dari singgasana', bentuk: 'umum', animasi: 'serang2', senjata: 'baut-raja',
      titik: [[0, 2, 'titik tolak di atas batu'], [1, 3.5, 'celah aman'], [4, 2, 'batu pendaratan']] }, // y = -0,5x^2 + 2x + 2
    { judul: 'Terkaman bulan purnama', bentuk: 'puncak', animasi: 'serang', senjata: 'cakar-raja',
      titik: [[1, 3, 'titik tolak di atas batu'], [3, 5, 'puncak lompatan'], [6, 0.5, 'batu pendaratan']] }, // y = -0,5(x-3)^2 + 5
    { judul: 'Hentakan cakar bumi', jenis: 'gali', kerusakan: 30, bentuk: 'puncak', animasi: 'serang', senjata: 'cakar-raja',
      gali: { nama: 'hentakan cakar bumi', area: 'menyapu seluruh permukaan dengan gelombang cakar', garis: 'batas tembus cakar', gaya: 'cakar' },
      titik: [[1, 0, 'lubang masuk'], [3.5, -2.5, 'titik terdalam'], [6, 0, 'lubang keluar']] },     // y = 0,4(x-3,5)^2 - 2,5
  ],
});
