/* =====================================================================
   Karakter pemain & senjata Serangan Goblin.
   Pemain memilih karakter di layar pembuka (tersimpan di perangkat), atau lewat ?karakter=<id>.

   SENJATA: aturan serangan balik saat QTE (tiap jawaban benar = satu serangan).
     nama           teks di pemilih karakter
     jarak          'dekat' → petualang menerjang lalu menebas; 'jauh' → menembak proyektil dari tempat
     kerusakan      nyawa musuh yang hilang tiap jawaban benar (pedang 6)
     kombo          kerusakan tambahan bila 4 dari 4 benar (pedang 4)
     tambahanWaktu  detik tambahan per soal QTE
     kataSerang     nama aksi di judul QTE (mis. 'Tebas', 'Panah')
     kataKena       teks setelah jawaban benar
     warnaPercikan  warna percikan saat musuh terkena
     proyektil      (senjata jauh) { tinggi: puncak lengkung parabola di atas garis lurus (satuan grafik),
                     lama: detik terbang, jeda: detik sebelum lepas, putar: ikut arah lintasan, jejak: warna jejak }

   KARAKTER: { id, nama, senjata, sprite?, deskripsi? }
     Gambar karakter dirakit di folder proyek karakter-petualang/ (karakter_data.py: gaya rambut,
     warna, ransel, senjata) lalu disematkan di atlas index.html sebagai baris '<sprite>_<animasi>'.
     sprite bawaan = id. Karakter yang sprite-nya tidak ada di atlas dilewati (muncul peringatan).
   ===================================================================== */
window.SENJATA = {
  pedang: {
    nama: 'Pedang', jarak: 'dekat', kerusakan: 6, kombo: 4, tambahanWaktu: 0,
    kataSerang: 'Tebas', kataKena: 'Tebasan masuk',
  },
  busur: {
    nama: 'Busur', jarak: 'jauh', kerusakan: 5, kombo: 4, tambahanWaktu: 1,
    kataSerang: 'Panah', kataKena: 'Panah tepat sasaran', warnaPercikan: '#e8d8a8',
    proyektil: { tinggi: 1.1, lama: 0.45, jeda: 0.1, putar: true, jejak: 'rgba(255,240,200,.5)' },
  },
  tongkat: {
    nama: 'Tongkat sihir', jarak: 'jauh', kerusakan: 4, kombo: 10, tambahanWaktu: 0,
    kataSerang: 'Sihir', kataKena: 'Bola sihir meledak', warnaPercikan: '#a8e8ff',
    proyektil: { tinggi: 2.4, lama: 0.6, jeda: 0.12, putar: false, jejak: 'rgba(120,210,255,.55)' },
  },
};

window.KARAKTER = [
  { id: 'petualang', nama: 'Petualang', senjata: 'pedang' },
  { id: 'rimba', nama: 'Pemanah Rimba', senjata: 'busur' },
  { id: 'penyihir', nama: 'Penyihir Muda', senjata: 'tongkat' },
];
