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

// export default class Star {
//     constructor(width, height, layer = 1) {
//         this.layer = layer;

//         this.reset(width, height);
//     }

//     reset(width, height) {
//         this.baseX = Math.random() * width;
//         this.baseY = Math.random() * height;

//         this.x = this.baseX;
//         this.y = this.baseY;

//         this.radius =
//             this.layer === 1
//                 ? Math.random() * 0.8 + 0.3
//                 : this.layer === 2
//                     ? Math.random() * 1.4 + 0.6
//                     : Math.random() * 2 + 1;

//         this.opacity = Math.random();

//         this.direction = Math.random() > 0.5 ? 1 : -1;

//         // this.speed =
//         //   this.layer === 1
//         //     ? 0.002
//         //     : this.layer === 2
//         //     ? 0.003
//         //     : 0.005;

//         this.speed =
//             this.layer === 1
//                 ? 0.012
//                 : this.layer === 2
//                     ? 0.018
//                     : 0.025;
//     }

//     update(mouseX, mouseY) {
//         this.opacity += this.speed * this.direction;

//         if (this.opacity > 1) this.direction = -1;

//         if (this.opacity < 0.2) this.direction = 1;

//         const factor =
//             this.layer === 1
//                 ? 4
//                 : this.layer === 2
//                     ? 10
//                     : 20;

//         this.x = this.baseX + mouseX / factor;

//         this.y = this.baseY + mouseY / factor;
//     }

//     //   draw(ctx) {
//     //     ctx.beginPath();

//     //     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

//     //     ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

//     //     ctx.fill();
//     //   }

//     draw(ctx) {
//         ctx.save();

//         ctx.shadowBlur = this.radius * 8;
//         ctx.shadowColor = "#9fd3ff";

//         ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

//         ctx.beginPath();
//         ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
//         ctx.fill();

//         ctx.restore();
//     }
// }

export default class Star {
    constructor(width, height, layer = 1) {
        this.layer = layer;
        this.reset(width, height);
    }

    reset(width, height) {
        this.baseX = Math.random() * width;
        this.baseY = Math.random() * height;

        this.phase = Math.random() * Math.PI * 2;
        this.twinkleSpeed = 0.0005 + Math.random() * 0.0006;

        this.x = this.baseX;
        this.y = this.baseY;

        this.vx = 0;
        this.vy = 0;

        this.radius =
            this.layer === 1
                ? Math.random() * 0.8 + 0.3
                : this.layer === 2
                    ? Math.random() * 1.4 + 0.6
                    : Math.random() * 2 + 1;

        this.opacity = Math.random();

        this.direction = Math.random() > 0.5 ? 1 : -1;

        this.speed =
            this.layer === 1
                ? 0.012
                : this.layer === 2
                    ? 0.018
                    : 0.025;
        this.hover = 0;
    }

    update(mouse, delta) {
        // this.opacity += this.speed * this.direction;
        this.opacity +=
            this.speed *
            this.direction *
            delta;

        if (this.opacity >= 1) this.direction = -1;
        if (this.opacity <= 0.2) this.direction = 1;

        this.phase += this.twinkleSpeed * delta * 16.666;

        this.opacity =
            0.7 +
            Math.sin(this.phase) * 0.25;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;

        // const distance = Math.sqrt(dx * dx + dy * dy);

        const distance = Math.hypot(
            mouse.x - this.x,
            mouse.y - this.y
        );

        const target =
            distance < 220 ? 1 : 0;

        this.hover +=
            (target - this.hover) *
            0.08 *
            delta;

        if (distance < 180) {
            const force = (180 - distance) / 180;

            this.vx += dx * force * 0.0025;
            this.vy += dy * force * 0.0025;
        }

        this.vx += (this.baseX - this.x) * 0.01;
        this.vy += (this.baseY - this.y) * 0.01;

        // this.vx *= 0.94;
        // this.vy *= 0.94;
        this.vx *= Math.pow(0.94, delta);
        this.vy *= Math.pow(0.94, delta);

        this.x += this.vx;
        this.y += this.vy;
    }

    //   draw(ctx) {
    //     ctx.save();

    //     ctx.shadowBlur = this.radius * 8;
    //     ctx.shadowColor = "#8fc9ff";

    //     ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

    //     ctx.beginPath();
    //     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    //     ctx.fill();

    //     ctx.restore();
    //   }


    draw(ctx) {
        ctx.save();

        // Color temperature
        // const colors = [
        //     "#ffffff",
        //     "#cfe9ff",
        //     "#b8d9ff",
        //     "#ffe8b0",
        // ];


        const palette = [
            {
                core: "#ffffff",
                glow: "rgba(255,255,255,",
            },
            {
                core: "#bfe3ff",
                glow: "rgba(120,190,255,",
            },
            {
                core: "#89c8ff",
                glow: "rgba(80,170,255,",
            },
            {
                core: "#ffe8b0",
                glow: "rgba(255,225,150,",
            },
        ];

        const star =
            palette[
            Math.floor(Math.random() * palette.length)
            ];

        const glow = ctx.createRadialGradient(
            this.x,
            this.y,
            0,
            this.x,
            this.y,
            this.radius * 10
        );

        glow.addColorStop(
            0,
            `${star.glow}${this.opacity * 0.18})`
        );

        glow.addColorStop(
            1,
            `${star.glow}0)`
        );

        // const color = colors[this.layer - 1] || "#ffffff";

        // ---------- OUTER GLOW ----------
        // const glow = ctx.createRadialGradient(
        //     this.x,
        //     this.y,
        //     0,
        //     this.x,
        //     this.y,
        //     this.radius * 10
        // );

        // glow.addColorStop(
        //     0,
        //     color.replace(")", "")
        // );

        // glow.addColorStop(
        //     0,
        //     `rgba(255,255,255,${this.opacity * 0.12})`
        // );

        // glow.addColorStop(
        //     1,
        //     "rgba(255,255,255,0)"
        // );

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius * 10,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // ---------- HALO ----------

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${this.opacity * 0.25
            })`;

        ctx.arc(
            this.x,
            this.y,
            this.radius * 2.4,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // ---------- CORE ----------

        ctx.beginPath();

        // ctx.fillStyle = color;
        ctx.fillStyle = star.core;

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();
    }

}