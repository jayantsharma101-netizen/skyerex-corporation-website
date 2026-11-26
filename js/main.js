(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const phone = '918005879230';
  const form = document.getElementById('enquiry-form');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const requirement = document.getElementById('requirement');
    if (requirement && params.get('type')) requirement.value = params.get('type');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const mobile = String(data.get('mobile') || '').trim();
      const need = String(data.get('requirement') || '').trim();
      if (!name || !mobile || !need) return;
      const message = `Hello Skyerex, I would like to make an enquiry.\n\nName: ${name}\nMobile: ${mobile}\nRequirement: ${need}`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  }
  document.querySelectorAll('.wa-product').forEach(link => {
    const product = link.dataset.product;
    const message = `Hello Skyerex, I would like to enquire about the ${product} cricket ball. Please share pricing and availability.`;
    link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    link.target = '_blank'; link.rel = 'noopener';
  });
})();
