const test = require('node:test');
const assert = require('node:assert');
const { addBook, resetBooks } = require('../src/books');
const { borrowBook } = require('../src/borrow');
const { returnBook } = require('../src/return');
const { isAvailable } = require('../src/bookStatus');

test.beforeEach(() => resetBooks());

test('TC1: buku tersedia dapat dipinjam', () => {
  const b = addBook('Algoritma', 'A');
  borrowBook(b, 'Budi');
  assert.strictEqual(b.status, 'dipinjam');
});

test('TC2: buku yang sedang dipinjam tidak boleh dipinjam lagi', () => {
  const b = addBook('Basis Data', 'B');
  borrowBook(b, 'Budi');
  assert.throws(() => borrowBook(b, 'Sari'));
});

test('TC3: status kembali tersedia setelah pengembalian', () => {
  const b = addBook('Jaringan', 'C');
  borrowBook(b, 'Budi');
  returnBook(b);
  assert.strictEqual(isAvailable(b), true);
  assert.strictEqual(b.riwayat.length, 2);
});
