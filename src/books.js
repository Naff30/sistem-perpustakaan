let books = [];
let nextId = 1;

function addBook(judul, penulis) {
  const book = { id: nextId++, judul, penulis, status: 'tersedia', riwayat: [] };
  books.push(book);
  return book;
}

function listBooks() {
  return books;
}

function deleteBook(id) {
  books = books.filter(b => b.id !== id);
}

function resetBooks() {
  books = [];
  nextId = 1;
}

module.exports = { addBook, listBooks, deleteBook, resetBooks };