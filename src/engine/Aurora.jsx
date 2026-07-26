import { motion } from "framer-motion";

const Aurora = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">

      <motion.div
        animate={{
          x: [-100, 150, -100],
          y: [-50, 80, -50],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "easeInOut",
        }}
        className="
        absolute
        left-1/2
        top-1/2
        h-[700px]
        w-[700px]
        rounded-full
        bg-blue-500/15
        blur-[150px]
        "
      />

      <motion.div
        animate={{
          x: [120, -150, 120],
          y: [100, -80, 100],
        }}
        transition={{
          repeat: Infinity,
          duration: 22,
          ease: "easeInOut",
        }}
        className="
        absolute
        right-0
        top-0
        h-[500px]
        w-[500px]
        rounded-full
        bg-cyan-400/10
        blur-[150px]
        "
      />

    </div>
  );
};

export default Aurora;