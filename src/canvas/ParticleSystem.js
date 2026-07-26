import Particle from "./Particle";

export default class ParticleSystem {

  constructor() {
    this.particles = [];
  }

  explode(x, y, amount = 250) {

    for (let i = 0; i < amount; i++) {

      this.particles.push(new Particle(x, y));

    }

  }

  update(ctx) {

    this.particles.forEach((particle) => {

      particle.update();

      particle.draw(ctx);

    });

    this.particles = this.particles.filter(
      (particle) => !particle.dead
    );

  }

}