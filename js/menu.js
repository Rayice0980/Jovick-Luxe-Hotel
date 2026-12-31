(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");
  if (!header || !toggle || !navigation) return;

  const phone = window.matchMedia("(max-width: 600px)");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("pointerdown", (event) => {
    if (
      toggle.getAttribute("aria-expanded") === "true" &&
      !toggle.contains(event.target) &&
      !navigation.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("focusin", (event) => {
    if (
      toggle.getAttribute("aria-expanded") === "true" &&
      !toggle.contains(event.target) &&
      !navigation.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      toggle.focus();
    }
  });

  phone.addEventListener("change", closeMenu);
  header.classList.add("menu-ready");
})();
