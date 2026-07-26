export default class ShootingStar {
    constructor(width, height) {
        this.width = width;
        this.height = height;

        this.reset();
    }

    reset() {
        this.x = Math.random() * this.width;

        this.y = Math.random() * (this.height / 2);

        this.length = 120;

        this.speed = 18;

        this.active = false;

        // this.delay = Math.random() * 8000 + 5000;

        this.delay = Math.random() * 300 + 120;
    }

    update(ctx, delta) {
        if (!this.active) {

            // this.delay--;
            this.delay -= delta;

            if (this.delay <= 0) {
                this.active = true;
            }

            return;
        }

        // this.x += this.speed;
        this.x +=
            this.speed * delta;

        // this.y += this.speed * 0.35;
        this.y +=
            this.speed *
            0.35 *
            delta;

        ctx.beginPath();

        ctx.moveTo(this.x, this.y);

        ctx.lineTo(
            this.x - this.length,
            this.y - this.length * 0.35
        );

        // ctx.strokeStyle = "rgba(255,255,255,.8)";

        // ctx.lineWidth = 2;

        ctx.save();

        ctx.strokeStyle = "#9fd3ff";
        ctx.shadowColor = "#9fd3ff";
        ctx.shadowBlur = 25;
        ctx.lineWidth = 2.5;

        ctx.stroke();
        ctx.restore();

        if (
            this.x >
            this.width + this.length
        ) {
            this.reset();
        }
    }
}