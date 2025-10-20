// utils/components/form.js
export class BookFormModal {
  constructor({ onSave, onDelete }) {
    this.onSave = onSave;
    this.onDelete = onDelete;
    this._buildModal();
    this._bindEvents();
  }

  _buildModal() {
    this.modal = document.createElement('div');
    this.modal.id = 'formModal';
    this.modal.className =
      'hidden fixed inset-0 bg-black/50 flex items-center justify-center z-50';

    const panel = document.createElement('div');
    panel.className =
      'bg-white w-11/12 max-w-lg rounded-2xl shadow-xl p-6 relative';

    this.titleEl = document.createElement('h3');
    this.titleEl.className = 'text-xl font-semibold mb-3';
    this.titleEl.textContent = 'Add New Book';

    this.form = document.createElement('form');
    this.form.id = 'bookForm';
    this.form.className = 'space-y-4';

    this.idInput = document.createElement('input');
    this.idInput.type = 'hidden';
    this.idInput.name = 'id';

    const makeField = (labelText, inputEl) => {
      const div = document.createElement('div');
      const label = document.createElement('label');
      label.className = 'block text-sm font-medium mb-1';
      label.textContent = labelText;
      div.appendChild(label);
      div.appendChild(inputEl);
      return div;
    };

    this.titleElInput = document.createElement('input');
    this.titleElInput.type = 'text';
    this.titleElInput.name = 'title';
    this.titleElInput.required = true;
    this.titleElInput.className =
      'w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-100';

    this.authorInput = document.createElement('input');
    this.authorInput.type = 'text';
    this.authorInput.name = 'author';
    this.authorInput.required = true;
    this.authorInput.className =
      'w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-100';

    this.yearInput = document.createElement('input');
    this.yearInput.type = 'number';
    this.yearInput.name = 'year';
    this.yearInput.className =
      'w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-100';

    this.descInput = document.createElement('textarea');
    this.descInput.name = 'description';
    this.descInput.rows = 4;
    this.descInput.className =
      'w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-100';

    this.form.appendChild(this.idInput);
    this.form.appendChild(makeField('Title', this.titleElInput));
    this.form.appendChild(makeField('Author', this.authorInput));
    this.form.appendChild(makeField('Year', this.yearInput));
    this.form.appendChild(makeField('Description', this.descInput));

    this.saveBtn = document.createElement('button');
    this.saveBtn.type = 'submit';
    this.saveBtn.className =
      'w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition';
    this.saveBtn.textContent = 'Save';

    // New Delete Button (only shows in edit mode)
    this.deleteBtn = document.createElement('button');
    this.deleteBtn.type = 'button';
    this.deleteBtn.className =
      'hidden w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-500 transition';
    this.deleteBtn.textContent = 'Delete';

    this.cancelBtn = document.createElement('button');
    this.cancelBtn.type = 'button';
    this.cancelBtn.className =
      'mt-3 w-full bg-gray-100 text-gray-800 py-2 rounded-lg hover:bg-gray-200 transition';
    this.cancelBtn.textContent = 'Cancel';

    this.form.appendChild(this.saveBtn);
    panel.appendChild(this.titleEl);
    panel.appendChild(this.form);
    panel.appendChild(this.deleteBtn);
    panel.appendChild(this.cancelBtn);

    this.modal.appendChild(panel);
    document.body.appendChild(this.modal);
  }

  _bindEvents() {
    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const book = {
        id: this.idInput.value || null,
        title: this.titleElInput.value.trim(),
        author: this.authorInput.value.trim(),
        year: this.yearInput.value ? Number(this.yearInput.value) : null,
        description: this.descInput.value.trim()
      };

      if (!book.title || !book.author) {
        alert("Title and Author are required!");
        return;
      }

      try {
        const method = book.id ? 'PUT' : 'POST';

        const res = await fetch('/controllers/BookController.php', {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(book)
        });

        const data = await res.json();

        if (data.success) {
          if (this.onSave) this.onSave(data.book || book);
          this.close();
        } else {
          alert(data.error || "Something went wrong.");
        }
      } catch (err) {
        console.error(err);
        alert("Network or server error.");
      }
    });

    // Delete Event
    this.deleteBtn.addEventListener('click', async () => {
      const id = this.idInput.value;
      if (!id) return;

      if (!confirm('Are you sure you want to delete this book?')) return;

      try {
        const res = await fetch(`/controllers/BookController.php?id=${id}`, {
          method: 'DELETE'
        });
        const data = await res.json();
        if (data.success) {
          if (this.onDelete) this.onDelete(id);
          this.close();
        } else {
          alert(data.error || 'Delete failed.');
        }
      } catch (err) {
        console.error(err);
        alert('Network or server error.');
      }
    });

    this.cancelBtn.addEventListener('click', () => this.close());

    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
        this.close();
      }
    });
  }

  open() {
    this.modal.classList.remove('hidden');
  }

  close() {
    this.modal.classList.add('hidden');
  }

  fillForm(book) {
    const isEdit = !!book?.id;
    this.titleEl.textContent = isEdit ? 'Edit Book' : 'Add New Book';
    this.idInput.value = book?.id || '';
    this.titleElInput.value = book?.title || '';
    this.authorInput.value = book?.author || '';
    this.yearInput.value =
      book?.year !== undefined && book?.year !== null ? book.year : '';
    this.descInput.value = book?.description || '';

    // Show or hide delete button
    this.deleteBtn.classList.toggle('hidden', !isEdit);

    this.open();
  }

  clearForm() {
    this.idInput.value = '';
    this.titleElInput.value = '';
    this.authorInput.value = '';
    this.yearInput.value = '';
    this.descInput.value = '';
    this.titleEl.textContent = 'Add New Book';
    this.deleteBtn.classList.add('hidden');
  }
}
