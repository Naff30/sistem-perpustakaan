function isAvailable(book) {
  return ['tersedia', 'dikembalikan'].includes(book.status) && !book.dipinjamOleh;
}

module.exports = { isAvailable };