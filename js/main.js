// Menu mobile : ouverture/fermeture du burger, fermeture au clic sur un lien.
(function () {
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("menu");
  if (!burger || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }

  burger.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
})();
