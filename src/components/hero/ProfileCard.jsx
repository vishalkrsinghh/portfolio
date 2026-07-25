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

import { motion } from "framer-motion";

import Card from "../ui/Card";

import site from "../../config/site";

const ProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.3,
        duration: 0.7,
      }}
    >
      <Card>

        <img
          src={site.profileImage}
          alt={site.name}
          className="
          h-full
          w-full
          rounded-3xl
          object-cover
          "
        />

      </Card>
    </motion.div>
  );
};

export default ProfileCard;