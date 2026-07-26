// export default class Renderer {
//     constructor(canvas) {
//         this.canvas = canvas;

//         this.ctx = canvas.getContext("2d");

//         this.items = [];

//         this.animationId = null;
//     }

//     add(item) {
//         this.items.push(item);
//     }

//     resize() {
//         this.canvas.width = window.innerWidth;
//         this.canvas.height = window.innerHeight;

//         this.items.forEach((item) => {
//             if (item.resize) {
//                 item.resize(
//                     this.canvas.width,
//                     this.canvas.height
//                 );
//             }
//         });
//     }

//     render = () => {
//         this.ctx.clearRect(
//             0,
//             0,
//             this.canvas.width,
//             this.canvas.height
//         );

//         // this.items.forEach((item) => {
//         //   item.update(this.ctx);
//         // });
//         this.items.forEach((item) => {
//             this.ctx.save();

//             if (item.blendMode) {
//                 this.ctx.globalCompositeOperation = item.blendMode;
//             }

//             item.update(this.ctx);

//             this.ctx.restore();
//         });

//         this.animationId =
//             requestAnimationFrame(this.render);
//     };

//     start() {
//         this.resize();

//         this.render();
//     }

//     stop() {
//         cancelAnimationFrame(this.animationId);
//     }
// }

export default class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.items = [];

    this.lastTime = 0;

    this.delta = 0;

    this.animationId = null;
  }

  add(item) {
    this.items.push(item);
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;

    this.items.forEach((item) => {
      item.resize?.(
        this.canvas.width,
        this.canvas.height
      );
    });
  }

  render = (time = 0) => {
    this.delta = (time - this.lastTime) / 16.666;

    this.lastTime = time;

    this.ctx.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );

    this.items.forEach((item) => {
      this.ctx.save();

      if (item.blendMode) {
        this.ctx.globalCompositeOperation =
          item.blendMode;
      }

      item.update(
        this.ctx,
        this.delta,
        time
      );

      this.ctx.restore();
    });

    this.animationId =
      requestAnimationFrame(this.render);
  };

  start() {
    this.resize();

    this.lastTime = performance.now();

    this.render(this.lastTime);
  }

  stop() {
    cancelAnimationFrame(this.animationId);
  }
}