import { FloatingButton } from './components/button.js';
import { BookFormModal } from './components/form.js';
import { BookGrid } from './components/grid.js';

const API_URL = '/controllers/BookController.php';

document.addEventListener('DOMContentLoaded', async () => {
  let books = [];

  // Load books from backend
  async function loadBooks() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        books = data.data.map((b) => ({
          id: b.id,
          title: b.title,
          author: b.author,
          year: b.year,
          description: b.description
        }));
      } else {
        books = [];
      }

      // Instead of directly rendering, apply filters
      applyFilters();

      const hero = document.getElementById('heroSection');
      if (books.length > 0 && hero) hero.remove();
    } catch (err) {
      console.error('Failed to load books:', err);
    }
  }

  // Create grid
  const grid = new BookGrid('#bookGridContainer', (book) => {
    form.fillForm(book);
  });

  // Search & Sort
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');

  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    let list = [...books];

    if (q) {
      list = list.filter(
        (b) =>
          (b.title || '').toLowerCase().includes(q) ||
          (b.author || '').toLowerCase().includes(q)
      );
    }

    const s = sortSelect.value;
    if (s === 'newest')
      list.sort((a, b) => (b.year || 0) - (a.year || 0));
    else if (s === 'oldest')
      list.sort((a, b) => (a.year || 0) - (b.year || 0));
    else if (s === 'title-asc')
      list.sort((a, b) =>
        (a.title || '').localeCompare(b.title || '')
      );
    else if (s === 'title-desc')
      list.sort((a, b) =>
        (b.title || '').localeCompare(a.title || '')
      );

    grid.render(list);
  }

  searchInput.addEventListener('input', applyFilters);
  sortSelect.addEventListener('change', applyFilters);

  // Modal for add/edit
  const form = new BookFormModal({
    onSave: async (book) => {
      try {
        if (book.id) {
          await updateBook(book);
        } else {
          await createBook(book);
        }
        await loadBooks();
      } catch (err) {
        console.error('Save error:', err);
      }
    }
  });

  // Floating Button
  new FloatingButton('#floatingButton', () => {
    form.clearForm();
    form.fillForm(null);
  });

  // Create
  async function createBook(book) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    const data = await res.json();
    if (!data.success) {
      console.error('Create failed:', data.error);
    }
  }

  // Update
  async function updateBook(book) {
    const res = await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    const data = await res.json();
    if (!data.success) {
      console.error('Update failed:', data.error);
    }
  }

  // Delete
  grid.onDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}?id=${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!data.success) {
        console.error('Delete failed:', data.error);
      }
      await loadBooks();
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  // Init - first load
  await loadBooks();

  // Auto-refresh every 3 seconds (with filters applied)
  setInterval(loadBooks, 3000);

});
