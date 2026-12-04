/**
 * Scrolls smoothly to a target element by its ID, offsetting by the navbar height.
 * @param {string} id - The ID of the target element (with or without '#').
 */
export const scrollToId = (id) => {
  const targetId = id.replace('#', '');
  if (targetId === 'register') {
    window.dispatchEvent(new CustomEvent('open-sdc-register'));
    return;
  }
  const el = document.getElementById(targetId);
  if (el) {
    const navbarHeight = 85; // Offset to clear the sticky navbar
    const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navbarHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};
