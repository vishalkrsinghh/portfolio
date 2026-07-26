export default class ConstellationSystem {
    constructor(starSystem) {
        this.starSystem = starSystem;

        this.mouse = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        };

        this.radius = 220;
        this.maxDistance = 110;
    }

    resize() { }

    setMouse(x, y) {
        this.mouse.x = x;
        this.mouse.y = y;
    }

    update(ctx) {
        const stars = this.starSystem.stars;

        const nearby = stars.filter((star) => {
            const dx = star.x - this.mouse.x;
            const dy = star.y - this.mouse.y;

            return (
                Math.sqrt(dx * dx + dy * dy) < this.radius &&
                star.radius > 1
            );
        });

        for (let i = 0; i < nearby.length; i++) {
            for (let j = i + 1; j < nearby.length; j++) {
                const a = nearby[i];
                const b = nearby[j];

                const dx = a.x - b.x;
                const dy = a.y - b.y;

                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist > this.maxDistance) continue;

                // const alpha =
                //   (1 - dist / this.maxDistance) * 0.35;

                const alpha =
                    (1 - dist / this.maxDistance) *
                    Math.min(a.hover, b.hover) *
                    0.45;

                ctx.beginPath();

                ctx.moveTo(a.x, a.y);

                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle = `rgba(120,180,255,${alpha})`;

                ctx.lineWidth = 1;

                ctx.stroke();
            }
        }
    }
}