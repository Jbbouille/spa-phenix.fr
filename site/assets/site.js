// Menu téléphone : ouvre / ferme la navigation principale.
(function () {
  var bouton = document.querySelector('.bouton-menu');
  if (!bouton) return;
  var racine = document.documentElement;
  function basculer(ouvrir) {
    racine.classList.toggle('menu-ouvert', ouvrir);
    bouton.setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
    bouton.setAttribute('aria-label', ouvrir ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  bouton.addEventListener('click', function () {
    basculer(bouton.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && racine.classList.contains('menu-ouvert')) { basculer(false); bouton.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (racine.classList.contains('menu-ouvert') && !e.target.closest('header')) basculer(false);
  });
  document.querySelectorAll('header nav a').forEach(function (a) {
    a.addEventListener('click', function () { basculer(false); });
  });
})();
