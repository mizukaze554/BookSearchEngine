// utils/components/grid.js
import { createBookCard } from './card.js';

export class BookGrid {
  constructor(selector, onCardDouble) {
    this.root = document.querySelector(selector);
    if (!this.root) {
      this.root = document.createElement('div');
      this.root.id = selector.replace('#', '');
      document.querySelector('main').appendChild(this.root);
    }
    this.books = [];
    this.onCardDouble = onCardDouble;
  }

  render(books) {
    this.books = Array.isArray(books) ? books.slice() : [];
    this._rebuild();
  }

  addBook(book) {
    if (book.id) {
      const idx = this.books.findIndex(
        (b) => String(b.id) === String(book.id)
      );
      if (idx !== -1) {
        this.books[idx] = { ...this.books[idx], ...book };
      } else {
        this.books.unshift({ ...book });
      }
    } else {
      const newId = `c${Date.now()}`;
      this.books.unshift({ ...book, id: newId });
    }
    this._rebuild();
  }

  updateBook(book) {
    const idx = this.books.findIndex((b) => String(b.id) === String(book.id));
    if (idx !== -1) {
      this.books[idx] = { ...this.books[idx], ...book };
      this._rebuild();
    }
  }

  _rebuild() {
    this.root.innerHTML = '';
    if (!this.books.length) {
      const emptyMsg = document.createElement('div');
      emptyMsg.className =
        'col-span-full text-center text-gray-500 py-12';
      emptyMsg.textContent =
        'No books yet — add one with the + button.';
      this.root.appendChild(emptyMsg);
      return;
    }

    this.books.forEach((book) => {
      const card = createBookCard(book);

      card.addEventListener('dblclick', (e) => {
        e.preventDefault();
        if (this.onCardDouble) this.onCardDouble(book);
      });

      card.addEventListener('click', () => {
        card.classList.add('ring-2', 'ring-gray-200');
        setTimeout(
          () => card.classList.remove('ring-2', 'ring-gray-200'),
          500
        );
      });

      this.root.appendChild(card);
    });
  }
}
