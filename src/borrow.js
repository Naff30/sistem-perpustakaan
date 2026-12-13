const { isAvailable } = require('./bookStatus');

function borrowBook(book, peminjam) {
   // if (!isAvailable(book)) throw new Error('Buku sedang dipinjam');
  book.status = 'dipinjam';
  book.dipinjamOleh = peminjam;
  book.riwayat.push({ aksi: 'pinjam', oleh: peminjam, tanggal: new Date().toISOString() });
  return book;
}

module.exports = { borrowBook };