// import Card from "../ui/Card";

// const ProfileCard = () => {
//   return (
//     <Card className="flex items-center justify-center">

//       <img
//         src="https://placehold.co/320x320"
//         alt="Profile"
//         className="rounded-3xl"
//       />

//     </Card>
//   );
// };

// export default ProfileCard;

// import { motion } from "framer-motion";

// import Card from "../ui/Card";

// import site from "../../config/site";

// const ProfileCard = () => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.8 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{
//         delay: 0.3,
//         duration: 0.7,
//       }}
//     >
//       <Card>

//         <img
//           src={site.profileImage}
//           alt={site.name}
//           className="
//           h-full
//           w-full
//           rounded-3xl
//           object-cover
//           "
//         />

//       </Card>
//     </motion.div>
//   );
// };

// export default ProfileCard;

import { motion } from "framer-motion";

import OrbitIcons from "./OrbitIcons";
import useTilt from "../../hooks/useTilt";
const ProfileCard = () => {
  // const tilt = useTilt(10);
  const {
    ref,
    rotateX,
    rotateY,
    onMouseMove,
    onMouseLeave,
  } = useTilt(10);
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="group relative flex h-[430px] w-[430px] items-center justify-center"
    >
      <OrbitIcons />

      <div className="absolute h-[340px] w-[340px] rounded-full bg-cyan-500/10 blur-3xl" />

      <motion.div
        // whileHover={{
        //   rotateX: 8,
        //   rotateY: -8,
        //   scale: 1.02,
        // }}
        // ref={tilt.ref}

        // onMouseMove={tilt.onMouseMove}

        // onMouseLeave={tilt.onMouseLeave}

        // style={{
        //   rotateX: tilt.rotateX,
        //   rotateY: tilt.rotateY,
        //   transformStyle: "preserve-3d",
        // }}


        ref={ref}

        onMouseMove={onMouseMove}

        onMouseLeave={onMouseLeave}

        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}

        transition={{
          type: "spring",
          stiffness: 180,
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 overflow-hidden rounded-3xl border border-cyan-400/20 bg-white/5 p-4 backdrop-blur-xl"
      >
        <div
          className="
absolute
inset-0
rounded-3xl
bg-gradient-to-br
from-cyan-400/10
via-transparent
to-purple-500/10
"
        />
        <img
          // src="/profile.png"
          alt="Vishal Singh"
          // className="h-[360px] w-[300px] rounded-2xl object-cover"
          className="
h-[360px]
w-[300px]
rounded-2xl
object-cover
transition-transform
duration-300
group-hover:scale-105
"
        />

        <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 backdrop-blur">
          {/* <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" /> */}
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-green-400 animate-ping" />

            <span className="relative block h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>

          <span className="text-xs text-white">
            Available
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileCard;