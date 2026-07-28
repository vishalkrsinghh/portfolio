// export default class Particle {
//   constructor(x, y, color = "#60A5FA") {
//     this.x = x;
//     this.y = y;

//     this.vx = (Math.random() - 0.5) * 8;
//     this.vy = (Math.random() - 0.5) * 8;

//     this.life = 1;

//     this.size = Math.random() * 3 + 2;

//     this.color = color;
//   }

//   update() {
//     this.x += this.vx;

//     this.y += this.vy;

//     this.vx *= 0.985;

//     this.vy *= 0.985;

//     this.life -= 0.012;
//   }

//   draw(ctx) {
//     ctx.save();

//     ctx.globalAlpha = this.life;

//     ctx.fillStyle = this.color;

//     ctx.beginPath();

//     ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

//     ctx.fill();

//     ctx.restore();
//   }

//   get dead() {
//     return this.life <= 0;
//   }
// }

export default class Particle {
  constructor(x, y, options = {}) {
    this.x = x;
    this.y = y;
    this.history = [];

    this.vx = options.vx ?? 0;
    this.vy = options.vy ?? 0;

    this.ax = 0;
    this.ay = 0;

    this.life = options.life ?? 120;
    this.maxLife = this.life;

    this.size = options.size ?? 2;

    this.color = options.color ?? "#ffffff";

    this.opacity = 1;

    this.friction = options.friction ?? 0.97;

    this.gravity = options.gravity ?? 0;
  }



  update(delta) {
    this.history.unshift({
      x: this.x,
      y: this.y,
    });

    if (this.history.length > 8) {
      this.history.pop();
    }
    this.vy += this.gravity * delta;

    this.vx += this.ax * delta;
    this.vy += this.ay * delta;

    this.vx *= Math.pow(this.friction, delta);
    this.vy *= Math.pow(this.friction, delta);

    this.x += this.vx * delta;
    this.y += this.vy * delta;

    this.life -= delta;

    this.opacity = this.life / this.maxLife;
  }

  // draw(ctx) {
  //   ctx.save();

  //   ctx.globalAlpha = this.opacity;

  //   ctx.beginPath();

  //   ctx.fillStyle = this.color;

  //   ctx.arc(
  //     this.x,
  //     this.y,
  //     this.size,
  //     0,
  //     Math.PI * 2
  //   );

  //   ctx.fill();

  //   ctx.restore();
  // }

  draw(ctx) {
    ctx.save();

    for (let i = 0; i < this.history.length - 1; i++) {
      const p1 = this.history[i];
      const p2 = this.history[i + 1];

      ctx.beginPath();

      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      ctx.strokeStyle = this.color;

      ctx.globalAlpha =
        this.opacity *
        (1 - i / this.history.length);

      ctx.lineWidth =
        this.size *
        (1 - i / this.history.length);

      ctx.stroke();
    }

    ctx.globalAlpha = this.opacity;

    ctx.beginPath();

    ctx.fillStyle = this.color;

    ctx.arc(
      this.x,
      this.y,
      this.size,
      0,
      Math.PI * 2
    );

    ctx.fill();

    ctx.restore();
  }

  get dead() {
    return this.life <= 0;
  }
}