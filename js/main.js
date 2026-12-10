// Header : masqué en haut de page (seul le burger reste visible), affiché dès qu'on scrolle.
// Menu mobile : ouverture/fermeture du burger, fermeture au clic sur un lien.
(function () {
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("menu");
  if (!header || !burger || !nav) return;

  function isOpen() {
    return nav.classList.contains("is-open");
  }

  function updateHeader() {
    header.classList.toggle("header--top", window.scrollY < 10 && !isOpen());
  }

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    updateHeader();
  }

  burger.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
})();
