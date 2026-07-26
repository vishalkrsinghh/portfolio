// import { motion, AnimatePresence } from "framer-motion";
// import { useEffect, useState } from "react";
// import { useBoot } from "./BootContext";

// const messages = [
//   "Initializing NOVA...",
//   "Loading Motion Engine...",
//   "Preparing Experience...",
//   "Rendering Interface...",
//   "WELCOME VISHAL.",
// ];

// const BootScreen = () => {
//   const { bootFinished, setBootFinished } = useBoot();

//   const [step, setStep] = useState(0);

//   useEffect(() => {
//     if (step >= messages.length) {
//       setTimeout(() => {
//         setBootFinished(true);
//       }, 700);

//       return;
//     }

//     const timer = setTimeout(() => {
//       setStep(step + 1);
//     }, 900);

//     return () => clearTimeout(timer);

//   }, [step]);

//   return (
//     <AnimatePresence>

//       {!bootFinished && (

//         <motion.div
//           exit={{
//             opacity: 0,
//             scale: 1.1,
//           }}
//           transition={{
//             duration: 1,
//           }}
//           className="
//           fixed
//           inset-0
//           z-[999]
//           flex
//           items-center
//           justify-center
//           bg-black
//           "
//         >

//           <div className="w-[650px] max-w-full p-8">

//             <div className="mb-10 text-2xl text-blue-400">
//               {messages[Math.min(step, messages.length - 1)]}
//             </div>

//             <div className="h-2 overflow-hidden rounded-full bg-zinc-800">

//               <motion.div
//                 animate={{
//                   width: `${(step / messages.length) * 100}%`,
//                 }}
//                 className="h-full bg-blue-500"
//               />

//             </div>

//           </div>

//         </motion.div>

//       )}

//     </AnimatePresence>
//   );
// };

// export default BootScreen;


import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { bootSteps } from "./data";
import BootTerminal from "./BootTerminal";

import { useBoot } from "./BootContext";

const BootScreen = () => {
  const { bootFinished, setBootFinished } = useBoot();

  const [index, setIndex] = useState(0);

  const [lines, setLines] = useState([]);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (index >= bootSteps.length) return;

    const current = bootSteps[index];

    const timer = setTimeout(() => {
      setLines((prev) => [...prev, current.label]);

      setProgress(
        ((index + 1) / bootSteps.length) * 100
      );

      setIndex((prev) => prev + 1);

    }, current.duration);

    return () => clearTimeout(timer);

  }, [index]);

  // useEffect(() => {
  //   if (progress !== 100) return;

  //   const enter = (e) => {
  //     if (e.key === "Enter") {
  //       setBootFinished(true);
  //     }
  //   };

  //   window.addEventListener("keydown", enter);

  //   return () =>
  //     window.removeEventListener(
  //       "keydown",
  //       enter
  //     );

  // }, [progress]);

  useEffect(() => {
  if (progress !== 100) return;

  const finish = () => {
    setBootFinished(true);
  };

  const enter = (e) => {
    if (e.key === "Enter") {
      finish();
    }
  };

  window.addEventListener("keydown", enter);

  window.addEventListener("click", finish);

  window.addEventListener("touchstart", finish);

  return () => {
    window.removeEventListener("keydown", enter);
    window.removeEventListener("click", finish);
    window.removeEventListener("touchstart", finish);
  };

}, [progress]);

  if (bootFinished) return null;

  return (
    <AnimatePresence>

      <motion.div
        exit={{
          opacity: 0,
        }}
        className="
        fixed
        inset-0
        z-[999]
        flex
        items-center
        justify-center
        bg-black
        "
      >
        <BootTerminal
          lines={lines}
          progress={progress}
          completed={progress === 100}
        />
      </motion.div>

    </AnimatePresence>
  );
};

export default BootScreen;