function isAvailable(book) {
  return ['tersedia', 'dikembalikan'].includes(book.status);
}

module.exports = { isAvailable };