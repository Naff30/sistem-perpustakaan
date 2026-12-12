function isAvailable(book) {
  return book.status === 'tersedia';
}

module.exports = { isAvailable };