// import Star from "./Star";

// export default class StarSystem {
//   constructor(width, height, count = 220) {
//     this.width = width;
//     this.height = height;

//     this.stars = [];

//     for (let i = 0; i < count; i++) {
//       this.stars.push(new Star(width, height));
//     }
//   }

//   resize(width, height) {
//     this.width = width;
//     this.height = height;

//     this.stars.forEach((star) => {
//       if (star.x > width || star.y > height) {
//         star.reset(width, height);
//       }
//     });
//   }

//   update(ctx) {
//     this.stars.forEach((star) => {
//       star.update();
//       star.draw(ctx);
//     });
//   }
// }

import Star from "./Star";

export default class StarSystem {
    constructor(width, height) {
        this.width = width;
        this.height = height;

        this.mouse = {
            x: 0,
            y: 0,
        };

        this.stars = [];

        for (let i = 0; i < 300; i++) {
            this.stars.push(new Star(width, height, 1));
        }

        for (let i = 0; i < 100; i++) {
            this.stars.push(new Star(width, height, 2));
        }

        for (let i = 0; i < 50; i++) {
            this.stars.push(new Star(width, height, 3));
        }
    }

    resize(width, height) {
        this.width = width;
        this.height = height;

        this.stars.forEach((star) => {
            star.reset(width, height);
        });
    }

    setMouse(x, y) {
        this.mouse.x = x;
        this.mouse.y = y;
    }

    update(ctx, delta){
        this.stars.forEach((star) => {
            //   star.update(this.mouse.x, this.mouse.y);
            // star.update(this.mouse);

            star.update(
                this.mouse,
                delta
            );
            star.draw(ctx);
        });

    }
}
