// import Particle from "./Particle";

// export default class ParticleSystem {

//   constructor() {
//     this.particles = [];
//   }

//   explode(x, y, amount = 250) {

//     for (let i = 0; i < amount; i++) {

//       this.particles.push(new Particle(x, y));

//     }

//   }

//   update(ctx) {

//     this.particles.forEach((particle) => {

//       particle.update();

//       particle.draw(ctx);

//     });

//     this.particles = this.particles.filter(
//       (particle) => !particle.dead
//     );

//   }

// }

import Emitter from "./Emitter";

export default class ParticleSystem {
  constructor() {
    this.emitter = new Emitter();
  }

  explode(x, y) {
    for (let i = 0; i < 80; i++) {
      const angle =
        Math.random() * Math.PI * 2;

      const speed =
        Math.random() * 7 + 2;

      this.emitter.emit({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 2 + 1,
        life: 70 + Math.random() * 40,
        color: "#9fd6ff",
        friction: 0.97,
      });
    }
  }

  update(ctx, delta) {
    this.emitter.update(ctx, delta);
  }
}