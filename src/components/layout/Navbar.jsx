// const Navbar = () => {
//   return (
//     <header className="sticky top-0 z-50 backdrop-blur-xl">
//       <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
//         <h1 className="text-xl font-bold tracking-wide">
//           Vishal<span className="text-blue-500">.</span>
//         </h1>

//         <ul className="hidden gap-8 md:flex">
//           <li><a href="#about">About</a></li>
//           <li><a href="#skills">Skills</a></li>
//           <li><a href="#projects">Projects</a></li>
//           <li><a href="#contact">Contact</a></li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;

import { motion } from "framer-motion";

import Container from "../ui/Container";
// import ThemeToggle from "./ThemeToggle";

import Logo from "./Logo";
import { useNavigation } from "../../providers/NavigationContext";
import NavLinks from "./NavLinks";

import useActiveSection from "../../hooks/useActiveSection";

const Navbar = () => {
  // const activeSection = useActiveSection();
      useActiveSection();

    const { activeSection } = useNavigation();

  return (
    <motion.header
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      className="
        fixed
        top-0
        z-50
        w-full
        border-b
        border-white/10
        bg-slate-950/70
        backdrop-blur-xl
      "
    >
      <Container>
        <div
          className="
            flex
            h-20
            items-center
            justify-between
          "
        >
          <Logo />

          <div className="hidden lg:block">
            <NavLinks
              activeSection={activeSection}
            />
          </div>
          {/* <ThemeToggle /> */}
        </div>
      </Container>
    </motion.header>
  );
};

export default Navbar;