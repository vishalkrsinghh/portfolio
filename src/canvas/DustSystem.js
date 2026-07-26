import DustParticle from "./DustParticle";

export default class DustSystem {
  constructor(width, height, count = 350) {
    this.width = width;
    this.height = height;

    this.mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    this.particles = [];

    for (let i = 0; i < count; i++) {
      this.particles.push(
        new DustParticle(width, height)
      );
    }
  }

  resize(width, height) {
    this.width = width;
    this.height = height;

    this.particles.forEach((particle) =>
      particle.reset(width, height)
    );
  }

  setMouse(x, y) {
    this.mouse.x = x;
    this.mouse.y = y;
  }

  update(ctx, delta) {
    this.particles.forEach((particle) => {
    //   particle.update(this.mouse);
    particle.update(
  this.mouse,
  delta
);

      particle.draw(ctx);
    });
  }
}