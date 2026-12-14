# Dokumentasi Pengujian

## Skenario pengujian

| ID | Skenario | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| TC1 | Buku tersedia dapat dipinjam | Tambah buku, panggil borrowBook | Status menjadi dipinjam | Status dipinjam | Lulus |
| TC2 | Buku yang sedang dipinjam tidak boleh dipinjam lagi | Pinjam buku, lalu pinjam lagi oleh orang lain | Error dilempar | Saat validasi sengaja dihapus: Missing expected exception (gagal). Setelah diperbaiki: error dilempar | Gagal, lalu diperbaiki dan lulus |
| TC3 | Status kembali tersedia setelah pengembalian | Pinjam, lalu kembalikan | isAvailable true, riwayat 2 entri | true, riwayat 2 | Lulus |

## Bug yang ditemukan
- Bug: pengecekan isAvailable di borrowBook dihapus, sehingga buku yang sedang dipinjam bisa dipinjam lagi.
- Ditemukan oleh: TC2 (pass 2, fail 1), commit a0e2245.
- Perbaikan: baris validasi dikembalikan di src/borrow.js, commit 41d3262 (PR #8).
- Hasil setelah perbaikan: pass 3, fail 0.

## Cara menjalankan
    npm test

@'

## Pengujian tambahan: konsistensi status setelah merge
| ID | Skenario | Hasil diharapkan | Status |
|---|---|---|---|
| TC4 | Buku yang dipinjam tidak tersedia (aturan hasil merge) | isAvailable false setelah dipinjam | Lulus |
| TC5 | Status dikembalikan dianggap tersedia dan dapat dipinjam lagi | Peminjaman berhasil, peminjam baru tercatat | Lulus |
| TC6 | Buku yang belum dipinjam tidak dapat dikembalikan | Error dilempar | Lulus |

Total setelah penambahan: pass 6, fail 0.
'@ | Add-Content -Encoding utf8 docs/TESTING.md
