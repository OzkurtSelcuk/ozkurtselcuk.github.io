/* Dil seçimi: Türkçe / English
 * Sayfa adresine ?lang=en eklenirse İngilizce açılır (yabancı şirketlere bu link verilebilir).
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const btn = document.getElementById('lang-btn');

  const TITLES = {
    tr: 'Selçuk Özkurt — Junior Backend Developer',
    en: 'Selçuk Özkurt — Junior Backend Developer',
  };

  function setLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    document.title = TITLES[lang];
    btn.textContent = lang === 'tr' ? 'EN' : 'TR';
    try { localStorage.setItem('lang', lang); } catch { /* gizli mod */ }
  }

  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch { /* gizli mod */ }
  setLang(fromUrl === 'en' || fromUrl === 'tr' ? fromUrl : saved === 'en' ? 'en' : 'tr');

  btn.addEventListener('click', () => setLang(root.dataset.lang === 'tr' ? 'en' : 'tr'));

  // Bölümler ekrana girdikçe yumuşakça belirsin
  if ('IntersectionObserver' in window) {
    root.classList.add('js');
    const items = document.querySelectorAll('section:not(.hero) > h2, .timeline > li, .project, .skill-rows, .edu-card, .contact-card, .about p');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of items) { el.classList.add('reveal'); io.observe(el); }
  }

  // E-posta adresini panoya kopyala
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copyBtn.dataset.email); } catch { return; }
      copyBtn.querySelector('.copy-label').hidden = true;
      copyBtn.querySelector('.copy-done').hidden = false;
      setTimeout(() => {
        copyBtn.querySelector('.copy-label').hidden = false;
        copyBtn.querySelector('.copy-done').hidden = true;
      }, 2000);
    });
  }
})();
