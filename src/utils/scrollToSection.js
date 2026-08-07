const NAVBAR_HEIGHT = 88;

export default function scrollToSection(id) {
  const section = document.getElementById(id);

  if (!section) return;

  const top =
    section.getBoundingClientRect().top +
    window.pageYOffset -
    NAVBAR_HEIGHT;

  window.scrollTo({
    top,
    behavior: "smooth",
  });
}