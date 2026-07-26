// import { useEffect, useRef } from "react";
// import ParticleSystem from "../canvas/ParticleSystem";

// const STAR_COUNT = 180;

// const CanvasBackground = () => {
//   const particles = new ParticleSystem();
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");

//     let animationFrame;

//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };

//     resize();

//     window.addEventListener("resize", resize);

//     const stars = Array.from({ length: STAR_COUNT }, () => ({
//       x: Math.random() * canvas.width,
//       y: Math.random() * canvas.height,
//       radius: Math.random() * 1.8 + 0.4,
//       speed: Math.random() * 0.15 + 0.02,
//       alpha: Math.random(),
//       direction: Math.random() > 0.5 ? 1 : -1,
//     }));

//     function animate() {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       for (const star of stars) {
//         star.alpha += 0.003 * star.direction;

//         if (star.alpha > 1) star.direction = -1;
//         if (star.alpha < 0.2) star.direction = 1;

//         ctx.beginPath();
//         ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
//         ctx.fill();
//       }

//       particles.update(ctx);
//       animationFrame = requestAnimationFrame(animate);
//     }

//     animate();

//           const click = (e) => {

//         particles.explode(e.clientX, e.clientY);

//       };

//       window.addEventListener("click", click);

//     return () => {
//       window.removeEventListener("click", click);
//       cancelAnimationFrame(animationFrame);
//       window.removeEventListener("resize", resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 -z-40 h-full w-full"
//     />
//   );
// };

// export default CanvasBackground;

import { useEffect, useRef } from "react";

import Renderer from "../canvas/Renderer";
import StarSystem from "../canvas/StarSystem";
import ParticleSystem from "../canvas/ParticleSystem";
import ShootingStar from "../canvas/ShootingStar";
import Nebula from "../canvas/Nebula";
import CursorGlow from "../canvas/CursorGlow";
import DustSystem from "../canvas/DustSystem";
import ConstellationSystem from "../canvas/ConstellationSystem";

const CanvasBackground = () => {


  const canvasRef = useRef(null);


  useEffect(() => {
    const canvas = canvasRef.current;
    const cursorGlow = new CursorGlow();

    const renderer = new Renderer(canvas);

    const nebula = new Nebula(
      window.innerWidth,
      window.innerHeight
    );
    const dust = new DustSystem(
      window.innerWidth,
      window.innerHeight
    );
    
    renderer.add(nebula);
    renderer.add(dust);
    renderer.add(cursorGlow);
    const stars = new StarSystem(
      window.innerWidth,
      window.innerHeight,
      220
    );
    const constellation = new ConstellationSystem(stars);

    const particles = new ParticleSystem();

    renderer.add(stars);
    renderer.add(constellation);

    const shootingStar = new ShootingStar(
      window.innerWidth,
      window.innerHeight
    );

    renderer.add(shootingStar);
    renderer.add(particles);

    renderer.start();

    const resize = () => renderer.resize();

    window.addEventListener("resize", resize);

    const click = (e) => {
      particles.explode(e.clientX, e.clientY);
    };

    window.addEventListener("click", click);

    // const stars = new StarSystem(...)

    // const mouseMove = (e) => {
    //   const x = e.clientX - window.innerWidth / 2;

    //   const y = e.clientY - window.innerHeight / 2;

    //   stars.setMouse(x, y);
    // };

    const mouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      dust.setMouse(x, y);
      stars.setMouse(x, y);
      cursorGlow.setMouse(x, y);
      constellation.setMouse(x, y);
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      renderer.stop();

      window.removeEventListener("resize", resize);

      window.removeEventListener("click", click);

      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-40 h-full w-full"
    />
  );
};

export default CanvasBackground;