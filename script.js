document.addEventListener('DOMContentLoaded', () => {
  const banner = document.getElementById('cookieBanner');
  if (localStorage.getItem('vladtaxiCookiesAccepted') === '1') banner.classList.add('hidden');
  document.getElementById('acceptCookies').addEventListener('click', () => {
    localStorage.setItem('vladtaxiCookiesAccepted','1');
    banner.classList.add('hidden');
  });

  document.querySelectorAll('[data-modal]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const modal = document.getElementById(link.dataset.modal);
      if (modal) modal.classList.add('open');
    });
  });
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.classList.contains('modal-close')) modal.classList.remove('open');
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'));
  });

  const form = document.getElementById('feedbackForm');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    success.style.display = 'block';
    form.reset();
    setTimeout(() => success.style.display = 'none', 8000);
  });

  const menu = document.querySelector('.menu-btn');
  menu.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? '' : 'flex';
    if (!visible) {
      nav.style.position='absolute'; nav.style.top='72px'; nav.style.right='6vw';
      nav.style.flexDirection='column'; nav.style.background='rgba(17,24,39,.97)';
      nav.style.padding='20px'; nav.style.borderRadius='16px';
    }
  });
});