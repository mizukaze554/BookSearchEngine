// utils/components/button.js
export class FloatingButton {
  constructor(selector, onClick) {
    this.button = document.querySelector(selector);
    if (!this.button) {
      this.button = document.createElement('button');
      this.button.id = selector.replace('#', '');
      this.button.className =
        'fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-gray-800 to-gray-700 text-white text-3xl flex items-center justify-center shadow-2xl hover:scale-105 transform transition';
      this.button.textContent = '+';
      document.body.appendChild(this.button);
    }
    this.button.addEventListener('click', (e) => {
      e.preventDefault();
      onClick();
    });
  }
}
