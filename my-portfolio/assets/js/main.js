
const components = ["header","hero","about","skills","models","ue","unity","contact","footer"];
components.forEach(c => {
  fetch(`components/${c}.html`).then(r => r.text()).then(html => {
    document.getElementById(c).innerHTML = html;
  });
});

// Smooth scroll for in-page links (delegated)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute('href');
  if (href === '#') return;
  const el = document.querySelector(href);
  if (el) {
    e.preventDefault();
    window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
  }
});
