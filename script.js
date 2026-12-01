// Année automatique dans le pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Lueur qui suit la souris
const glow = document.querySelector(".glow");
window.addEventListener("pointermove", (e) => {
  glow.style.setProperty("--x", e.clientX + "px");
  glow.style.setProperty("--y", e.clientY + "px");
});

// Bordure sous la barre de navigation après un scroll
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

// Apparition des sections au scroll
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach((el) => revealObserver.observe(el));

// Lien actif dans le menu selon la section visible
const links = document.querySelectorAll(".nav nav a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach((s) => s && spy.observe(s));

// Texte tapé dans le hero : modifiez la liste
const words = ["SISR (réseaux et systèmes)", "SLAM (développement)"];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typed.textContent = words[0];
} else {
  let w = 0, i = 0, deleting = false;
  function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 70); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1800); }
    else if (i > 0) { i--; setTimeout(tick, 35); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
  }
  setTimeout(tick, 1200);
}
