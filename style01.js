// A tiny interactive touch
console.log("🚀 Noorwell Portfolio Loaded");

window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
    nav.style.backdropFilter = 'blur(10px)';
  } else {
    nav.style.backgroundColor = 'transparent';
  }
});
