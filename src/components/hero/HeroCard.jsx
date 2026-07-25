// import Card from "../ui/Card";

// import CTAButtons from "./CTAButtons";
// import SocialLinks from "./SocialLinks";
// import AvailabilityBadge from "./AvailabilityBadge";

// import site from "../../config/site";

// const HeroCard = () => {
//   return (
//     <Card className="h-full">

//       <AvailabilityBadge />

//       <p className="mt-8 text-zinc-400">
//         Hello, I'm
//       </p>

//       <h1 className="mt-3 text-6xl font-bold">
//         {site.name}
//       </h1>

//       <h2 className="mt-4 text-3xl text-blue-500">
//         {site.title}
//       </h2>

//       <p className="mt-6 max-w-xl leading-8 text-zinc-400">
//         {site.description}
//       </p>

//       <CTAButtons />

//       <SocialLinks />

//     </Card>
//   );
// };

// export default HeroCard;

import { motion } from "framer-motion";

import Card from "../ui/Card";

import CTAButtons from "./CTAButtons";
import SocialLinks from "./SocialLinks";
import AvailabilityBadge from "./AvailabilityBadge";

import site from "../../config/site";

const HeroCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Card className="h-full">

        <AvailabilityBadge />

        <p className="mt-8 text-zinc-400">
          👋 Hello, I'm
        </p>

        <h1 className="mt-3 text-6xl font-bold">
          {site.name}
        </h1>

        <h2 className="mt-5 text-3xl text-blue-500">
          {site.title}
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
          {site.description}
        </p>

        <CTAButtons />

        <SocialLinks />

      </Card>
    </motion.div>
  );
};

export default HeroCard;