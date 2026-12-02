# Permainan Matematika

Kumpulan game pendidikan matematika berbahasa Indonesia tentang fungsi kuadrat. Buka `index.html` di browser untuk masuk ke layar **pilihan level**.

| Level | Game | Topik | Berkas |
| --- | --- | --- | --- |
| Tutorial | Jejak Parabola | Fungsi kuadrat (bentuk puncak, akar, umum) | `jejak-parabola/index.html` |
| Level 1 | Serangan Goblin | Fungsi kuadrat + bilangan negatif (QTE) | `serangan-goblin/index.html` |
| Level 2 | Sarang Kobold | Fungsi kuadrat + bilangan negatif (QTE) | `serangan-goblin/index.html?level=2` |
| Level 3 | Puncak Griffin (musuh terbang) | Fungsi kuadrat + bilangan negatif (QTE) | `serangan-goblin/index.html?level=3` |

## iPad dan Mac

Semua layar dirancang muat satu layar tanpa scroll di iPad (tegak dan mendatar, Safari) dan Mac. Semua kontrol bisa diketuk; tombol papan ketik (Enter, Spasi) hanya jalan pintas tambahan di Mac. Game baru sebaiknya mengikuti pola yang sama: `.app` setinggi `100dvh`, arena mengisi sisa ruang, panel aksi di kolom kanan saat mendatar.

## Kemajuan

Saat level selesai, game menyimpan `localStorage['permainan.selesai.<id>']` (misalnya `tutorial`, `level1`). Layar pilihan level menandai level itu ✓ Selesai. Kemajuan tersimpan per perangkat dan bisa dihapus lewat tautan "Hapus kemajuan" di bawah layar level.

## Menambah level baru

1. Taruh game di foldernya sendiri (misalnya `nama-game/index.html`), atau pakai mesin Serangan Goblin dengan berkas `serangan-goblin/musuh-levelN.js` (lihat README di folder itu).
2. Di `index.html` (root), isi atau tambahkan satu objek di daftar `LEVELS`: `id`, `label`, `judul`, `tautan`, `deskripsi`, `topik`, `info`, dan `ikon` (`parabola`, `goblin`, `kobold`, `griffin`, atau `bintang`). Selama `tautan` masih `null`, kartunya tampil sebagai "Segera".
3. Saat level selesai, panggil `localStorage.setItem('permainan.selesai.<id>', '1')` di dalam `try/catch`.
4. Beri tombol kembali ke `../index.html` di header game.
