// Parallax starfield background.

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  twinkle: number;
}

export class Starfield {
  private stars: Star[] = [];
  private w = 0;
  private h = 0;

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    const count = Math.round((w * h) / 9000);
    this.stars = Array.from({ length: count }, () => this.makeStar(true));
  }

  private makeStar(anywhere: boolean): Star {
    return {
      x: anywhere ? Math.random() * this.w : this.w + 4,
      y: Math.random() * this.h,
      r: Math.random() * 1.6 + 0.3,
      speed: Math.random() * 0.4 + 0.1,
      twinkle: Math.random() * Math.PI * 2,
    };
  }

  update(dt: number, moving: boolean) {
    for (const s of this.stars) {
      if (moving) s.x -= s.speed * s.r * dt * 2;
      s.twinkle += dt * 0.004;
      if (s.x < -4) {
        Object.assign(s, this.makeStar(false));
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const light = document.documentElement.dataset.theme === "light";
    for (const s of this.stars) {
      const a = 0.4 + Math.sin(s.twinkle) * 0.3;
      ctx.globalAlpha = Math.max(0.1, a);
      ctx.fillStyle = light
        ? (s.r > 1.2 ? "#e11d48" : "#e8d5c4")
        : (s.r > 1.2 ? "#fde68a" : "#cfd6e6");
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
