function isAvailable(book) {
  return book.status === 'tersedia' && !book.dipinjamOleh;
}

module.exports = { isAvailable };