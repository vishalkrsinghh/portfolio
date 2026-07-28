import Particle from "./Particle";

export default class Emitter {
  constructor() {
    this.particles = [];
  }

  emit(config) {
    this.particles.push(new Particle(
      config.x,
      config.y,
      config
    ));
  }

  update(ctx, delta) {
    this.particles.forEach((p) => {
      p.update(delta);
      p.draw(ctx);
    });

    this.particles =
      this.particles.filter((p) => !p.dead);
  }
}