# Dokumentasi Merge Conflict

## File yang konflik
src/bookStatus.js, fungsi isAvailable

## Branch yang terlibat
- feature-peminjaman (di-merge lebih dulu lewat PR #2)
- feature-pengembalian (PR #3, mengalami konflik)

## Versi A (feature-peminjaman / main)
return book.status === 'tersedia' && !book.dipinjamOleh;

## Versi B (feature-pengembalian)
return ['tersedia', 'dikembalikan'].includes(book.status);

## Versi final (hasil penyelesaian)
return ['tersedia', 'dikembalikan'].includes(book.status) && !book.dipinjamOleh;

## Keputusan penggabungan
Kedua aturan dipertahankan. Versi A mencegah buku yang masih punya data peminjam aktif dipinjam lagi. Versi B menambah status "dikembalikan" sebagai status yang boleh dipinjam. Keduanya tidak saling bertentangan, sehingga digabung dengan operator AND.

## Langkah penyelesaian
1. Menjalankan git merge origin/main di branch feature-pengembalian
2. Git melaporkan CONFLICT pada src/bookStatus.js
3. Konflik dibuka dan diselesaikan manual di VS Code
4. Commit penyelesaian: fd2d0f9
5. Push, lalu merge PR #3 (commit merge 2157910)

## Verifikasi
Alur pinjam lalu kembali dijalankan ulang (node cek.js) dengan hasil true, false, true. Status buku konsisten.
