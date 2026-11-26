(() => {
  const openers = document.querySelectorAll('[data-open-modal]');
  let lastFocus = null;
  function close(modal) { modal.hidden = true; document.body.classList.remove('modal-open'); if (lastFocus) lastFocus.focus(); }
  openers.forEach(button => button.addEventListener('click', () => {
    const modal = document.getElementById(`modal-${button.dataset.openModal}`);
    if (!modal) return; lastFocus = button; modal.hidden = false; document.body.classList.add('modal-open');
    const closeButton = modal.querySelector('.modal-close'); if (closeButton) closeButton.focus();
  }));
  document.querySelectorAll('.service-modal').forEach(modal => {
    modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', () => close(modal)));
    modal.addEventListener('keydown', event => { if (event.key === 'Escape') close(modal); });
  });
})();
