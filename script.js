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
})();
