import { Starfield } from "./stars";
import type { GameState, Pipe, Rect } from "./types";
import { milestones } from "../data/content";

const HI_KEY = "flappy_dev_hi";

interface Callbacks {
  onScore: (score: number) => void;
  onState: (state: GameState, score: number, best: number) => void;
}

export class Game {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;

  private stars = new Starfield();
  private state: GameState = "ready";
  private raf = 0;
  private last = 0;

  // orb physics (logical px)
  private orbX = 0;
  private orbY = 0;
  private vy = 0;
  private radius = 13;
  private trail: { x: number; y: number }[] = [];

  private pipes: Pipe[] = [];
  private spawnTimer = 0;
  private score = 0;
  private best = 0;

  // floating milestone tags cleared
  private tags: { text: string; x: number; y: number; life: number }[] = [];

  private reducedMotion: boolean;

  constructor(
    private canvas: HTMLCanvasElement,
    private cb: Callbacks,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2D context unavailable");
    this.ctx = ctx;
    this.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    this.best = this.loadBest();
    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.loop(performance.now());
  }

  // ---- public controls ----
  flap() {
    if (this.state === "ready") {
      this.start();
    } else if (this.state === "playing") {
      this.vy = this.flapImpulse();
    } else if (this.state === "dead") {
      this.reset();
      this.start();
    }
  }

  getState() {
    return this.state;
  }

  // ---- sizing ----
  private resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    this.w = rect.width;
    this.h = rect.height;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.stars.resize(this.w, this.h);
    this.radius = Math.max(10, Math.min(16, this.h * 0.02));
    if (this.state === "ready") {
      this.orbX = this.w * 0.28;
      this.orbY = this.h * 0.5;
    }
  }

  // tuned per-height so difficulty is consistent across screens
  private get speed() {
    return Math.max(150, this.w * 0.22);
  }
  private get gap() {
    return Math.max(150, this.h * 0.3);
  }
  private get pipeW() {
    return Math.max(56, this.w * 0.07);
  }
  private gravity() {
    return this.h * 1.6;
  }
  private flapImpulse() {
    return -this.h * 0.52;
  }
  private get spawnEvery() {
    return (this.pipeW + this.w * 0.42) / this.speed; // seconds
  }

  // ---- lifecycle ----
  private start() {
    this.state = "playing";
    this.vy = this.flapImpulse();
    this.cb.onState(this.state, this.score, this.best);
  }

  private reset() {
    this.pipes = [];
    this.tags = [];
    this.trail = [];
    this.spawnTimer = 0;
    this.score = 0;
    this.orbX = this.w * 0.28;
    this.orbY = this.h * 0.5;
    this.vy = 0;
    this.cb.onScore(0);
  }

  private die() {
    this.state = "dead";
    if (this.score > this.best) {
      this.best = this.score;
      this.saveBest(this.best);
    }
    this.cb.onState(this.state, this.score, this.best);
  }

  // ---- loop ----
  private loop = (now: number) => {
    const dt = Math.min(0.033, (now - this.last) / 1000) || 0;
    this.last = now;
    this.update(dt);
    this.render();
    this.raf = requestAnimationFrame(this.loop);
  };

  private update(dt: number) {
    const moving = this.state === "playing";
    this.stars.update(dt * 1000, moving || this.state === "ready");

    if (this.state === "playing") {
      this.vy += this.gravity() * dt;
      this.orbY += this.vy * dt;

      // trail
      this.trail.unshift({ x: this.orbX, y: this.orbY });
      if (this.trail.length > 14) this.trail.pop();

      // spawn pipes
      this.spawnTimer += dt;
      if (this.spawnTimer >= this.spawnEvery) {
        this.spawnTimer = 0;
        this.spawnPipe();
      }

      // move pipes
      for (const p of this.pipes) p.x -= this.speed * dt;
      this.pipes = this.pipes.filter((p) => p.x + this.pipeW > -20);

      // scoring + collision
      for (const p of this.pipes) {
        if (!p.scored && p.x + this.pipeW < this.orbX) {
          p.scored = true;
          this.score++;
          this.cb.onScore(this.score);
          this.tags.push({
            text: p.label,
            x: this.orbX,
            y: this.orbY,
            life: 1,
          });
        }
        if (this.hitsPipe(p)) this.die();
      }

      // floor / ceiling
      if (this.orbY + this.radius >= this.h || this.orbY - this.radius <= 0) {
        this.orbY = Math.max(
          this.radius,
          Math.min(this.h - this.radius, this.orbY),
        );
        this.die();
      }
    } else if (this.state === "ready" && !this.reducedMotion) {
      // gentle idle bob
      this.orbY = this.h * 0.5 + Math.sin(this.last / 500) * 10;
    }

    // tag animation
    for (const t of this.tags) {
      t.y -= 40 * dt;
      t.x -= this.speed * dt;
      t.life -= dt * 0.6;
    }
    this.tags = this.tags.filter((t) => t.life > 0);
  }

  private spawnPipe() {
    const margin = this.gap / 2 + 40;
    const gapY = margin + Math.random() * (this.h - margin * 2);
    const label = milestones[this.score % milestones.length];
    this.pipes.push({ x: this.w + 20, gapY, gap: this.gap, scored: false, label });
  }

  private orbRect(): Rect {
    const r = this.radius;
    return { x: this.orbX - r, y: this.orbY - r, w: r * 2, h: r * 2 };
  }

  private hitsPipe(p: Pipe): boolean {
    const o = this.orbRect();
    const topH = p.gapY - p.gap / 2;
    const botY = p.gapY + p.gap / 2;
    const inX = o.x + o.w > p.x && o.x < p.x + this.pipeW;
    if (!inX) return false;
    return o.y < topH || o.y + o.h > botY;
  }

  private get isLight() {
    return document.documentElement.dataset.theme === "light";
  }

  // ---- render ----
  private render() {
    const ctx = this.ctx;
    const light = this.isLight;
    const g = ctx.createLinearGradient(0, 0, 0, this.h);
    if (light) {
      g.addColorStop(0, "#dde3f5");
      g.addColorStop(1, "#eaecf5");
    } else {
      g.addColorStop(0, "#07080d");
      g.addColorStop(1, "#0d0f1b");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.w, this.h);

    this.stars.draw(ctx);

    for (const p of this.pipes) this.drawPipe(ctx, p);
    this.drawTags(ctx);
    this.drawOrb(ctx);
  }

  private drawPipe(ctx: CanvasRenderingContext2D, p: Pipe) {
    const light = this.isLight;
    const topH = p.gapY - p.gap / 2;
    const botY = p.gapY + p.gap / 2;
    ctx.save();
    ctx.shadowColor = light ? "rgba(124,58,237,0.3)" : "rgba(167,139,250,0.5)";
    ctx.shadowBlur = 16;
    const grad = ctx.createLinearGradient(p.x, 0, p.x + this.pipeW, 0);
    if (light) {
      grad.addColorStop(0, "#c7cde8");
      grad.addColorStop(0.5, "#d8ddf0");
      grad.addColorStop(1, "#c7cde8");
    } else {
      grad.addColorStop(0, "#151a2e");
      grad.addColorStop(0.5, "#232a46");
      grad.addColorStop(1, "#151a2e");
    }
    ctx.fillStyle = grad;
    this.roundRect(ctx, p.x, -20, this.pipeW, topH + 20, 8);
    ctx.fill();
    this.roundRect(ctx, p.x, botY, this.pipeW, this.h - botY + 20, 8);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = light ? "#7c3aed" : "#a78bfa";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p.x, topH);
    ctx.lineTo(p.x + this.pipeW, topH);
    ctx.moveTo(p.x, botY);
    ctx.lineTo(p.x + this.pipeW, botY);
    ctx.stroke();
    ctx.restore();
  }

  private drawOrb(ctx: CanvasRenderingContext2D) {
    const light = this.isLight;
    const orbColor = light ? "#0891b2" : "#22d3ee";
    const orbGlow = light ? "rgba(8,145,178,0.9)" : "rgba(34,211,238,0.9)";
    const orbGlowTransp = light ? "rgba(8,145,178,0)" : "rgba(34,211,238,0)";
    const orbCenter = light ? "#e0f7fa" : "#e8fdff";

    for (let i = this.trail.length - 1; i >= 0; i--) {
      const t = this.trail[i];
      const a = (1 - i / this.trail.length) * 0.35;
      ctx.globalAlpha = a;
      ctx.fillStyle = orbColor;
      ctx.beginPath();
      ctx.arc(t.x, t.y, this.radius * (1 - i / this.trail.length), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    const grd = ctx.createRadialGradient(this.orbX, this.orbY, 1, this.orbX, this.orbY, this.radius * 2);
    grd.addColorStop(0, orbCenter);
    grd.addColorStop(0.4, orbColor);
    grd.addColorStop(1, orbGlowTransp);
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(this.orbX, this.orbY, this.radius * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = orbGlow;
    ctx.shadowBlur = 18;
    ctx.fillStyle = orbCenter;
    ctx.beginPath();
    ctx.arc(this.orbX, this.orbY, this.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawTags(ctx: CanvasRenderingContext2D) {
    const light = this.isLight;
    const tagColor = light ? "#7c3aed" : "#a78bfa";
    const tagGlow = light ? "rgba(124,58,237,0.5)" : "rgba(167,139,250,0.6)";
    ctx.save();
    ctx.font = "600 14px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    for (const t of this.tags) {
      ctx.globalAlpha = Math.max(0, Math.min(1, t.life));
      ctx.fillStyle = tagColor;
      ctx.shadowColor = tagGlow;
      ctx.shadowBlur = 10;
      ctx.fillText(t.text, t.x, t.y - this.radius - 10);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  private loadBest(): number {
    try {
      return Number(localStorage.getItem(HI_KEY)) || 0;
    } catch {
      return 0;
    }
  }
  private saveBest(v: number) {
    try {
      localStorage.setItem(HI_KEY, String(v));
    } catch {
      /* ignore */
    }
  }

  destroy() {
    cancelAnimationFrame(this.raf);
  }
}
