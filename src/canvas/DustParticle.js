export default class DustParticle {
    constructor(width, height) {
        this.reset(width, height);
    }

    reset(width, height) {
        this.width = width;
        this.height = height;

        this.baseX = Math.random() * width;
        this.baseY = Math.random() * height;

        this.x = this.baseX;
        this.y = this.baseY;

        this.radius = Math.random() * 1.2 + 0.2;

        this.opacity = Math.random() * 0.25 + 0.05;

        this.speedX = (Math.random() - 0.5) * 0.08;
        this.speedY = (Math.random() - 0.5) * 0.08;

        this.depth = Math.random() * 0.8 + 0.2;
    }

    update(mouse, delta) {
        // this.baseX += this.speedX;
        // this.baseY += this.speedY;
        this.baseX +=
            this.speedX * delta;

        this.baseY +=
            this.speedY * delta;

        if (this.baseX < 0) this.baseX = this.width;
        if (this.baseX > this.width) this.baseX = 0;

        if (this.baseY < 0) this.baseY = this.height;
        if (this.baseY > this.height) this.baseY = 0;

        this.x =
            this.baseX +
            (mouse.x - window.innerWidth / 2) *
            this.depth *
            0.02;

        this.y =
            this.baseY +
            (mouse.y - window.innerHeight / 2) *
            this.depth *
            0.02;
    }

    draw(ctx) {
        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;

        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fill();
    }
}