// export default class Star {
//   constructor(width, height) {
//     this.reset(width, height);
//   }

//   reset(width, height) {
//     this.x = Math.random() * width;
//     this.y = Math.random() * height;

//     this.radius = Math.random() * 1.8 + 0.3;

//     this.opacity = Math.random();

//     this.direction = Math.random() > 0.5 ? 1 : -1;

//     this.speed = Math.random() * 0.004 + 0.001;
//   }

//   update() {
//     this.opacity += this.speed * this.direction;

//     if (this.opacity >= 1) this.direction = -1;

//     if (this.opacity <= 0.2) this.direction = 1;
//   }

//   draw(ctx) {
//     ctx.beginPath();

//     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

//     ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

//     ctx.fill();
//   }
// }

export default class Star {
    constructor(width, height, layer = 1) {
        this.layer = layer;

        this.reset(width, height);
    }

    reset(width, height) {
        this.baseX = Math.random() * width;
        this.baseY = Math.random() * height;

        this.x = this.baseX;
        this.y = this.baseY;

        this.radius =
            this.layer === 1
                ? Math.random() * 0.8 + 0.3
                : this.layer === 2
                    ? Math.random() * 1.4 + 0.6
                    : Math.random() * 2 + 1;

        this.opacity = Math.random();

        this.direction = Math.random() > 0.5 ? 1 : -1;

        // this.speed =
        //   this.layer === 1
        //     ? 0.002
        //     : this.layer === 2
        //     ? 0.003
        //     : 0.005;

        this.speed =
            this.layer === 1
                ? 0.012
                : this.layer === 2
                    ? 0.018
                    : 0.025;
    }

    update(mouseX, mouseY) {
        this.opacity += this.speed * this.direction;

        if (this.opacity > 1) this.direction = -1;

        if (this.opacity < 0.2) this.direction = 1;

        const factor =
            this.layer === 1
                ? 4
                : this.layer === 2
                    ? 10
                    : 20;

        this.x = this.baseX + mouseX / factor;

        this.y = this.baseY + mouseY / factor;
    }

    //   draw(ctx) {
    //     ctx.beginPath();

    //     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

    //     ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

    //     ctx.fill();
    //   }

    draw(ctx) {
        ctx.save();

        ctx.shadowBlur = this.radius * 8;
        ctx.shadowColor = "#9fd3ff";

        ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}