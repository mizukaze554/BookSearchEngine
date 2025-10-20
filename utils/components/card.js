// utils/components/card.js
export function createBookCard(book) {
  const container = document.createElement('div');
  container.className =
    'bg-white rounded-xl border border-gray-100 p-5 shadow hover:shadow-lg transition cursor-pointer select-none';

  const title = document.createElement('h3');
  title.className = 'text-lg font-semibold truncate';
  title.textContent = book.title || 'Untitled';

  const meta = document.createElement('p');
  meta.className = 'text-sm text-gray-500 mt-1';
  meta.textContent = `${book.author || 'Unknown'} ${
    book.year ? '• ' + book.year : ''
  }`;

  const desc = document.createElement('p');
  desc.className = 'text-gray-700 mt-3 text-sm';
  desc.textContent = book.description || '';

  const actions = document.createElement('div');
  actions.className = 'flex items-center justify-between mt-4';

  const idBadge = document.createElement('span');
  idBadge.className = 'text-xs text-gray-400';
  idBadge.textContent = `ID: ${book.id}`;

  const editHint = document.createElement('span');
  editHint.className = 'text-xs text-gray-500';
  editHint.textContent = 'Double-click to edit';

  actions.appendChild(idBadge);
  actions.appendChild(editHint);

  container.appendChild(title);
  container.appendChild(meta);
  container.appendChild(desc);
  container.appendChild(actions);

  container._book = { ...book };
  return container;
}
