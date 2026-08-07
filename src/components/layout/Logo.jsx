// import { motion } from "framer-motion";

// const Logo = () => {
//   return (
//     <motion.a
//       href="#hero"
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//       className="
//         text-2xl
//         font-black
//         tracking-tight
//       "
//     >
//       <span className="text-white">Vishal</span>
//       <span className="text-cyan-400">.</span>
//     </motion.a>
//   );
// };

// export default Logo;

import { motion } from "framer-motion";
import scrollToSection from "../../utils/scrollToSection";

const Logo = () => {
  return (
    <motion.button
      type="button"
      onClick={() => scrollToSection("hero")}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="
        text-2xl
        font-black
        tracking-tight
      "
    >
      <span className="text-white">
        Vishal
      </span>

      <span className="text-cyan-400">
        .
      </span>
    </motion.button>
  );
};

export default Logo;