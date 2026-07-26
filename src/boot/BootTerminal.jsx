import { motion } from "framer-motion";

const BootTerminal = ({
  lines,
  progress,
  completed,
}) => {
  return (
    <div
      className="
      w-full
      max-w-3xl
      rounded-3xl
      border
      border-blue-500/20
      bg-black/70
      p-10
      font-mono
      backdrop-blur-xl
      "
    >
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="
        mb-8
        text-5xl
        font-bold
        tracking-[0.4em]
        text-blue-400
        "
      >
        NOVA
      </motion.h1>

      <p className="mb-8 text-zinc-400">
        {">"} boot nova
      </p>

      {lines.map((line) => (
        <motion.div
          key={line}
          initial={{
            opacity: 0,
            x: -15,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="mb-3 flex justify-between"
        >
          <span>{line}</span>

          <span className="text-green-400">
            ✓
          </span>
        </motion.div>
      ))}

      <div className="mt-10 h-2 overflow-hidden rounded-full bg-zinc-800">

        <motion.div
          animate={{
            width: `${progress}%`,
          }}
          className="h-full bg-blue-500"
        />

      </div>

      {completed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="
          mt-8
          text-center
          text-xl
          text-green-400
          "
        >
          PRESS ENTER
        </motion.div>
      )}
    </div>
  );
};

export default BootTerminal;