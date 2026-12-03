/* ════════════════════════════════════════════════════════════
   PROFIL — ROBOT « ESPACE RÉSERVÉ » (page profil uniquement)
   ────────────────────────────────────────────────────────────
   Point d'entrée unique :
     window.albexiaSetProfilAccess(estCreateur)
   À appeler depuis loadSoumissions(), une fois le statut créateur connu.
   Tant que cet appel n'a pas eu lieu, rien n'est modifié.
   ════════════════════════════════════════════════════════════ */
(function () {
  var PAGE_ID = 'profile-page';

  function pageEl() { return document.getElementById(PAGE_ID); }

  /* Rejoue l'animation à chaque affichage (respecte reduced-motion) */
  function playRobotScene() {
    var scene = document.querySelector('#profil-reserve .robot-scene');
    if (!scene) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    scene.classList.remove('play');
    void scene.getBoundingClientRect(); /* reflow : relance les keyframes */
    scene.classList.add('play');
  }

  /* Affiche (sans accès) ou masque (accès créateur) l'espace réservé */
  function applyProfilAccess(hasAccess) {
    var page = pageEl();
    var reserve = document.getElementById('profil-reserve');
    if (!page) return;
    if (hasAccess) {
      page.classList.remove('no-access');
      if (reserve) reserve.style.display = 'none';
      return;
    }
    page.classList.add('no-access');
    if (reserve) reserve.style.display = '';
    playRobotScene();
  }

  /* Rejeu de l'animation quand un utilisateur sans accès ouvre Paramètres */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-section="parametres"]') : null;
    if (t && pageEl() && pageEl().classList.contains('no-access')) {
      setTimeout(playRobotScene, 60);
    }
  });

  window.albexiaSetProfilAccess = applyProfilAccess;
  window.albexiaPlayRobotScene  = playRobotScene;
})();
