// import { useEffect, useState } from "react";

// const sections = [
//   "hero",
//   "about",
//   "skills",
//   "experience",
//   "projects",
//   "education",
//   "contact",
// ];

// export default function useActiveSection() {
//   const [activeSection, setActiveSection] =
//     useState("hero");

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       {
//         threshold: 0.4,
//       }
//     );

//     sections.forEach((id) => {
//       const section = document.getElementById(id);

//       if (section) observer.observe(section);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return activeSection;
// }

// import { useEffect, useState } from "react";

// const sections = [
//   "hero",
//   "about",
//   "skills",
//   "experience",
//   "projects",
//   "education",
//   "contact",
// ];

// const NAVBAR_HEIGHT = 90;

// export default function useActiveSection() {
//   const [activeSection, setActiveSection] = useState("hero");

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollPosition = window.scrollY + NAVBAR_HEIGHT + 20;

//       let currentSection = sections[0];

//       for (const id of sections) {
//         const section = document.getElementById(id);

//         if (!section) continue;

//         if (scrollPosition >= section.offsetTop) {
//           currentSection = id;
//         }
//       }

//       setActiveSection(currentSection);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     window.addEventListener("resize", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//       window.removeEventListener("resize", handleScroll);
//     };
//   }, []);

//   return activeSection;
// }

// import { useEffect, useState } from "react";

// import { sectionIds } from "../config/navigation";

// const NAVBAR_HEIGHT = 88;

// export default function useActiveSection() {
//   const [activeSection, setActiveSection] =
//     useState(sectionIds[0]);

//   useEffect(() => {
//     let ticking = false;

//     const updateActiveSection = () => {
//       const scrollPosition =
//         window.scrollY + NAVBAR_HEIGHT + 30;

//       let current = sectionIds[0];

//       for (const id of sectionIds) {
//         const section = document.getElementById(id);

//         if (!section) continue;

//         if (scrollPosition >= section.offsetTop) {
//           current = id;
//         }
//       }

//       setActiveSection((prev) =>
//         prev === current ? prev : current
//       );

//       ticking = false;
//     };

//     const handleScroll = () => {
//       if (!ticking) {
//         requestAnimationFrame(updateActiveSection);
//         ticking = true;
//       }
//     };

//     updateActiveSection();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     window.addEventListener("resize", updateActiveSection);

//     return () => {
//       window.removeEventListener(
//         "scroll",
//         handleScroll
//       );
//       window.removeEventListener(
//         "resize",
//         updateActiveSection
//       );
//     };
//   }, []);

//   return activeSection;
// }

import { useEffect } from "react";
import { sectionIds } from "../config/navigation";
import { useNavigation } from "../providers/NavigationContext";

const NAVBAR_HEIGHT = 88;

export default function useActiveSection() {
  const { setActiveSection } = useNavigation();

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const scrollY =
        window.scrollY + NAVBAR_HEIGHT + 30;

      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (!section) continue;

        if (scrollY >= section.offsetTop) {
          current = id;
        }
      }

      setActiveSection((prev) =>
        prev === current ? prev : current
      );

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [setActiveSection]);
}