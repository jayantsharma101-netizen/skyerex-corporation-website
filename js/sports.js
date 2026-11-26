(() => {
  const phone = '918005879230';
  document.querySelectorAll('[data-product-card]').forEach(card => {
    const image = card.querySelector('[data-image]');
    const link = card.querySelector('.wa-product');
    card.querySelectorAll('.colour-option').forEach(button => {
      button.addEventListener('click', () => {
        const colour = button.dataset.colour;
        image.src = button.dataset.src;
        image.alt = `Skyerex ${card.dataset.productCard} ${colour.toLowerCase()} cricket ball product photograph`;
        card.querySelectorAll('.colour-option').forEach(option => {
          const selected = option === button;
          option.classList.toggle('is-selected', selected);
          option.setAttribute('aria-pressed', String(selected));
        });
        link.dataset.colour = colour;
        const message = `Hello Skyerex, I would like to enquire about the ${card.dataset.productCard} cricket ball in ${colour}. Please share pricing and availability.`;
        link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      });
    });
    const initial = link.dataset.colour || 'White';
    const message = `Hello Skyerex, I would like to enquire about the ${card.dataset.productCard} cricket ball in ${initial}. Please share pricing and availability.`;
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    link.target = '_blank'; link.rel = 'noopener';
  });
})();
