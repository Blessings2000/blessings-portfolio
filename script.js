const hello = document.getElementById("hello");

if (hello) {
  const hour = new Date().getHours();
  const part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  hello.textContent = "Good " + part + ", I'm";
}

// Dark mode toggle: remembers your choice between visits.
const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (toggle) {
    toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || "light");

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
}

const buttons = document.querySelectorAll(".btn");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  document.addEventListener("mousemove", event => {
    buttons.forEach(btn => {
      const box = btn.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(x, y);

      if (distance < 200) {
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      } else {
        btn.style.transform = "";
      }
    });
  });
}
