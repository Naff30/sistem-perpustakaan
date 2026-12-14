# Changelog

## v1.1.1
### Diperbaiki
- Isi CHANGELOG.md, CONFIGURATION.md, dan TESTING.md dirapikan dari sisa perintah PowerShell

## v1.1.0
### Ditambahkan
- Tombol Pinjam dan Kembalikan pada antarmuka (feature-ui-peminjaman)
- Tiga skenario pengujian konsistensi status setelah merge (TC4-TC6)

### Diperbaiki
- Dokumentasi konfigurasi dirapikan

## v1.0.0
### Ditambahkan
- Fitur data buku: tambah, tampil, hapus (feature-buku)
- Fitur peminjaman buku (feature-peminjaman)
- Fitur pengembalian buku (feature-pengembalian)
- Aturan status ketersediaan buku hasil penyelesaian merge conflict
- Konfigurasi development, testing, production
- Pengujian otomatis 3 skenario (npm test)

### Diperbaiki
- Validasi buku yang sedang dipinjam tidak boleh dipinjam lagi (PR #8)