export default class Nebula {

    blendMode = "lighter";
    constructor(width, height) {
        this.resize(width, height);

        this.clouds = [];

        for (let i = 0; i < 4; i++) {
            this.clouds.push(this.createCloud());
        }
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
    }

    createCloud() {
        // const colors = [
        //   "90,150,255",
        //   "120,90,255",
        //   "0,220,255",
        //   "255,120,220",
        // ];
        const colors = [
            "45,25,110",   // Deep purple
            "70,40,160",   // Royal purple
            "70,180,255",  // Light blue
            "0,150,255",   // Cyan blue
        ];

        return {
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            // radius: 220 + Math.random() * 180,
            radius: 350 + Math.random() * 250,
            color: colors[Math.floor(Math.random() * colors.length)],
            // alpha: 0.08 + Math.random() * 0.05,
            alpha: 0.16 + Math.random() * 0.08,
            // vx: (Math.random() - 0.5) * 0.08,
            // vy: (Math.random() - 0.5) * 0.08,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            pulse: Math.random() * Math.PI * 2,
        };
    }

    update(ctx, delta) {
        this.clouds.forEach((cloud) => {
            // cloud.pulse += 0.004;
            // cloud.x += cloud.vx;
            // cloud.y += cloud.vy;
            cloud.pulse +=
                0.004 * delta;
            cloud.x +=
                cloud.vx * delta;

            cloud.y +=
                cloud.vy * delta;

            if (cloud.x < -cloud.radius) cloud.x = this.width + cloud.radius;
            if (cloud.x > this.width + cloud.radius) cloud.x = -cloud.radius;

            if (cloud.y < -cloud.radius) cloud.y = this.height + cloud.radius;
            if (cloud.y > this.height + cloud.radius) cloud.y = -cloud.radius;

            const gradient = ctx.createRadialGradient(
                cloud.x,
                cloud.y,
                0,
                cloud.x,
                cloud.y,
                cloud.radius
            );

            // gradient.addColorStop(
            //     0,
            //     `rgba(${cloud.color},${cloud.alpha})`
            // );

            const alpha =
                cloud.alpha + Math.sin(cloud.pulse) * 0.03;

            gradient.addColorStop(
                0,
                `rgba(${cloud.color},${alpha})`
            );

            gradient.addColorStop(
                1,
                `rgba(${cloud.color},0)`
            );

            ctx.fillStyle = gradient;

            ctx.beginPath();
            ctx.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
            ctx.fill();
        });
    }
}