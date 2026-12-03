import "./styles/main.css";
import { Game } from "./game/engine";
import { renderSections } from "./sections/sections";
import { profile } from "./data/content";
import type { GameState } from "./game/types";

const app = document.querySelector<HTMLDivElement>("#app")!;

// Theme toggle — persisted in localStorage
const savedTheme = localStorage.getItem("theme") ?? "dark";
if (savedTheme === "light") document.documentElement.dataset.theme = "light";

const [first, ...rest] = profile.name.split(" ");

app.innerHTML = `
  <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme">
    <span id="theme-icon">${savedTheme === "light" ? "🌙" : "☀️"}</span>
    <span id="theme-label">${savedTheme === "light" ? "dark" : "light"}</span>
  </button>
  <section class="hero">
    <canvas id="game-canvas"></canvas>
    <div class="hud" id="hud" hidden>0</div>
    <div class="hero-overlay" id="overlay">
      <h1 class="brand">${first} <span class="accent">${rest.join(" ")}</span></h1>
      <p class="hero-tag">${profile.tagline}</p>
      <div class="cta-row">
        <button class="btn" id="play-btn">▶ Play to explore</button>
      </div>
      <p class="hint">click / tap / space to flap</p>
    </div>
    <button class="skip" id="skip-btn" aria-label="Skip to portfolio">
      <span>skip intro</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </section>
  ${renderSections()}
`;

const canvas = document.querySelector<HTMLCanvasElement>("#game-canvas")!;
const overlay = document.querySelector<HTMLDivElement>("#overlay")!;
const hud = document.querySelector<HTMLDivElement>("#hud")!;
const playBtn = document.querySelector<HTMLButtonElement>("#play-btn")!;
const skipBtn = document.querySelector<HTMLButtonElement>("#skip-btn")!;

const game = new Game(canvas, {
  onScore: (s) => {
    hud.textContent = String(s);
  },
  onState: (state: GameState, score, best) => {
    hud.hidden = state !== "playing";
    if (state === "playing") {
      overlay.classList.remove("ready");
      overlay.innerHTML = "";
    } else if (state === "dead") {
      overlay.classList.add("ready");
      overlay.innerHTML = `
        <h1 class="brand" style="font-size:clamp(1.4rem,4vw,2.2rem)">
          ${score} <span class="accent">cleared</span>
        </h1>
        <p class="hero-tag">best: ${best} · ${milestoneLine(score)}</p>
        <div class="cta-row">
          <button class="btn" id="retry-btn">↻ Play again</button>
          <a class="btn ghost" href="#about" id="explore-btn">Explore portfolio ↓</a>
        </div>
        <p class="hint">click / tap / space to flap</p>`;
      document
        .querySelector("#retry-btn")
        ?.addEventListener("click", (e) => {
          e.stopPropagation();
          game.flap();
        });
    }
  },
});

function milestoneLine(score: number): string {
  if (score === 0) return "warming up";
  if (score < 4) return "nice start";
  if (score < 8) return "you've got the touch";
  return "you clearly like to ship 🚀";
}

// ---- input ----
function flap(e?: Event) {
  if (e && (e.target as HTMLElement)?.closest("a, .skip, #explore-btn")) return;
  game.flap();
}

canvas.addEventListener("pointerdown", flap);
playBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  game.flap();
});

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    game.flap();
  }
});

skipBtn.addEventListener("click", () => {
  document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
});

// Theme toggle
const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle")!;
const themeIcon = document.querySelector<HTMLSpanElement>("#theme-icon")!;
const themeLabel = document.querySelector<HTMLSpanElement>("#theme-label")!;
themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme === "light";
  if (isLight) {
    delete document.documentElement.dataset.theme;
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "light";
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.dataset.theme = "light";
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "dark";
    localStorage.setItem("theme", "light");
  }
});

// ---- scroll reveal ----
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

export {};
