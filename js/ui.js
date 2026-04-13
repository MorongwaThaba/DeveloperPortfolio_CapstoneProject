const topNav = document.querySelector(".topNav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

initialiseUi();

function initialiseUi() {
  attachUiEventListeners();
  handleNavScroll();
}

function attachUiEventListeners() {
  menuToggle.addEventListener("click", toggleMobileMenu);

  window.addEventListener("scroll", handleNavScroll);
}

// toggle nav
function toggleMobileMenu() {
  navLinks.classList.toggle("navOpen");
  const menuIsOpen = navLinks.classList.contains("navOpen");
  menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
}

function handleNavScroll() {
  if (window.scrollY > 400) {
    topNav.classList.add("scrolled");
  } else {
    topNav.classList.remove("scrolled");
  }
}
