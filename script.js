document.getElementById("year").textContent = new Date().getFullYear();
 
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 
/* Terminal : modifie les lignes ici */
const lines = [
  { cmd: "whoami", out: "nacim fenniche" },
  { cmd: "cat formation.txt", out: "BTS SIO - option SISR" },
  { cmd: "systemctl status portfolio", out: "active (running)" }
];
const term = document.getElementById("terminal");
 
function render(done, current) {
  term.innerHTML = done + current + '<span class="cursor"></span>';
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
 
async function runTerminal() {
  if (reduceMotion) {
    term.textContent = lines.map((l) => "$ " + l.cmd + "\n" + l.out).join("\n");
    return;
  }
  await wait(1500);
  let done = "";
  for (const l of lines) {
    const prompt = "$ ";
    for (let i = 0; i <= l.cmd.length; i++) {
      render(done, prompt + l.cmd.slice(0, i));
      await wait(55);
    }
    await wait(350);
    done += prompt + l.cmd + "\n" + l.out + "\n";
    render(done, "");
    await wait(450);
  }
}
runTerminal();
 
/* Glitch aléatoire sur la lettre et le nom */
const glitchTargets = document.querySelectorAll(".letter, .glitch");
function glitchOnce() {
  glitchTargets.forEach((el) => el.classList.add("glitching"));
  setTimeout(() => glitchTargets.forEach((el) => el.classList.remove("glitching")), 180);
}
if (!reduceMotion) {
  (function loop() {
    setTimeout(() => { glitchOnce(); loop(); }, 2500 + Math.random() * 4000);
  })();
}
 
/* Inclinaison de la lettre selon la souris */
const letter = document.querySelector(".letter");
if (!reduceMotion) {
  window.addEventListener("pointermove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    letter.style.setProperty("--ry", x * 14 + "deg");
    letter.style.setProperty("--rx", -y * 10 + "deg");
  });
}
 
/* Apparition des sections au scroll */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
 
/* Lien actif dans le menu */
const links = document.querySelectorAll(".nav nav a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
links.forEach((a) => {
  const s = document.querySelector(a.getAttribute("href"));
  if (s) spy.observe(s);
});
 
