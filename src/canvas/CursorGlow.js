export default class CursorGlow {
  constructor() {
    this.mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
  }

  setMouse(x, y) {
    this.mouse.x = x;
    this.mouse.y = y;
  }

  update(ctx) {
    const gradient = ctx.createRadialGradient(
      this.mouse.x,
      this.mouse.y,
      0,
      this.mouse.x,
      this.mouse.y,
      220
    );

    gradient.addColorStop(0, "rgba(80,160,255,.18)");
    gradient.addColorStop(0.4, "rgba(80,160,255,.08)");
    gradient.addColorStop(1, "rgba(80,160,255,0)");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.arc(
      this.mouse.x,
      this.mouse.y,
      220,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }
}