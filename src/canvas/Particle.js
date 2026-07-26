export default class Particle {
  constructor(x, y, color = "#60A5FA") {
    this.x = x;
    this.y = y;

    this.vx = (Math.random() - 0.5) * 8;
    this.vy = (Math.random() - 0.5) * 8;

    this.life = 1;

    this.size = Math.random() * 3 + 2;

    this.color = color;
  }

  update() {
    this.x += this.vx;

    this.y += this.vy;

    this.vx *= 0.985;

    this.vy *= 0.985;

    this.life -= 0.012;
  }

  draw(ctx) {
    ctx.save();

    ctx.globalAlpha = this.life;

    ctx.fillStyle = this.color;

    ctx.beginPath();

    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

    ctx.fill();

    ctx.restore();
  }

  get dead() {
    return this.life <= 0;
  }
}