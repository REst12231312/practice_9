const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const opened = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!opened));
  nav.classList.toggle('open', !opened);
});

document.querySelectorAll('.filter-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-button.active')?.classList.remove('active');
    button.classList.add('active');
    document.querySelectorAll('.article-card').forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    });
  });
});

const stepsPanel = document.querySelector('.steps-panel');
document.querySelector('.start-experiment')?.addEventListener('click', () => {
  stepsPanel.hidden = false;
  stepsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('.close-steps')?.addEventListener('click', () => { stepsPanel.hidden = true; });

document.querySelectorAll('.subscribe-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]');
    if (email?.reportValidity()) {
      const note = form.querySelector('small');
      if (note) note.textContent = 'Спасибо! В этой учебной версии подписка работает как демонстрация.';
      form.reset();
    }
  });
});

const revealItems = document.querySelectorAll('.topic-card, .news-card, .article-card, .experiment-preview, .news-row, .principles-grid article');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => { item.classList.add('reveal'); observer.observe(item); });
} else revealItems.forEach((item) => item.classList.add('is-visible'));
