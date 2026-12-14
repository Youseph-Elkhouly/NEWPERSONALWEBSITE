// Hovering a project with data-app-store shows a "Try it on the App Store" card
// to the right of the page. The card lives on <body> so the scaled, clipped
// portfolio layout can't cut it off.
document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('[data-app-store]').forEach(card => {
    const name = card.dataset.appName || 'this app';
    const popup = document.createElement('a');
    popup.className = 'app-store-popup';
    popup.href = card.dataset.appStore;
    popup.target = '_blank';
    popup.rel = 'noopener noreferrer';
    popup.setAttribute('aria-label', `Try ${name} on the App Store`);
    popup.innerHTML = `
      ${card.dataset.appPreview ? `<img class="app-store-popup-preview" src="${card.dataset.appPreview}" alt="${name} App Store listing" loading="lazy" decoding="async" />` : ''}
      <span class="app-store-popup-row">
      ${card.dataset.appIcon ? `<img class="app-store-popup-icon" src="${card.dataset.appIcon}" alt="" width="44" height="44" />` : ''}
      <span class="app-store-popup-text">
        <span class="app-store-popup-kicker">Now on iPhone</span>
        <span class="app-store-popup-title">Try it out on the App Store</span>
        <span class="app-store-popup-cta">Download free <span aria-hidden="true">↗</span></span>
      </span>
      </span>`;
    document.body.append(popup);

    let hideTimer;
    const place = () => {
      const rect = card.getBoundingClientRect();
      const screen = card.closest('.portfolio-screen')?.getBoundingClientRect() || rect;
      // Fill the free space right of the page, between 280px and 440px.
      popup.style.width = `${Math.max(280, Math.min(440, window.innerWidth - screen.right - 56))}px`;
      const width = popup.offsetWidth;
      const height = popup.offsetHeight;
      const left = Math.min(screen.right + 28, window.innerWidth - width - 16);
      const top = Math.max(16, Math.min(rect.top + rect.height / 2 - height / 2, window.innerHeight - height - 16));
      popup.style.left = `${left}px`;
      popup.style.top = `${top}px`;
    };
    const show = () => {
      clearTimeout(hideTimer);
      place();
      popup.classList.add('is-visible');
    };
    // A short delay lets the pointer travel from the row to the card.
    const hide = () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => popup.classList.remove('is-visible'), 220);
    };

    card.addEventListener('mouseenter', show);
    card.addEventListener('mouseleave', hide);
    popup.addEventListener('mouseenter', show);
    popup.addEventListener('mouseleave', hide);
    card.addEventListener('focusin', show);
    card.addEventListener('focusout', hide);
    window.addEventListener('resize', () => popup.classList.contains('is-visible') && place());
  });
});
