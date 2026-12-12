function returnBook(book) {
  if (book.status !== 'dipinjam') throw new Error('Buku tidak sedang dipinjam');
  book.riwayat.push({ aksi: 'kembali', oleh: book.dipinjamOleh, tanggal: new Date().toISOString() });
  book.status = 'tersedia';
  book.dipinjamOleh = null;
  return book;
}

module.exports = { returnBook };