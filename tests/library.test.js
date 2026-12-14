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

test('TC4: aturan hasil merge, buku yang dipinjam tidak tersedia', () => {
  const b = addBook('Pemrograman Web', 'D');
  assert.strictEqual(isAvailable(b), true);
  borrowBook(b, 'Budi');
  assert.strictEqual(isAvailable(b), false);
});

test('TC5: status dikembalikan dianggap tersedia dan dapat dipinjam lagi', () => {
  const b = addBook('Sistem Operasi', 'E');
  borrowBook(b, 'Budi');
  returnBook(b);
  b.status = 'dikembalikan';
  assert.strictEqual(isAvailable(b), true);
  borrowBook(b, 'Sari');
  assert.strictEqual(b.status, 'dipinjam');
  assert.strictEqual(b.dipinjamOleh, 'Sari');
});

test('TC6: buku yang belum dipinjam tidak dapat dikembalikan', () => {
  const b = addBook('Jaringan Komputer', 'F');
  assert.throws(() => returnBook(b));
});
