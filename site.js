function syncLanguageLink() {
  document.querySelector('#lang').hash = location.hash;
}
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);
