import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaAws,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const icons = [
  { Icon: FaReact, angle: 0, color: "#61DAFB" },
  { Icon: FaNodeJs, angle: 51, color: "#68A063" },
  { Icon: SiJavascript, angle: 102, color: "#F7DF1E" },
  { Icon: SiMongodb, angle: 154, color: "#47A248" },
  { Icon: SiExpress, angle: 206, color: "#ffffff" },
  { Icon: FaGitAlt, angle: 257, color: "#F1502F" },
  { Icon: FaAws, angle: 309, color: "#FF9900" },
];

const radius = 165;

const OrbitIcons = () => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 40,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute inset-0"
    >
      {icons.map(({ Icon, angle, color }, index) => {
        const rad = (angle * Math.PI) / 180;

        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;

        return (
          <motion.div
            key={index}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
            whileHover={{
              scale: 1.25,
            }}
          >
            <Icon
              size={28}
              color={color}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default OrbitIcons;