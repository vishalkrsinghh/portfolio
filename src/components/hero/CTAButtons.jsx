// import Button from "../ui/Button";

// const CTAButtons = () => {
//   return (
//     <div className="mt-8 flex flex-wrap gap-4">
//       <Button>
//         Hire Me
//       </Button>

//       <Button
//         className="bg-transparent border border-zinc-700 hover:bg-zinc-800"
//       >
//         Download CV
//       </Button>
//     </div>
//   );
// };

// export default CTAButtons;

// import Button from "../ui/Button";
// import site from "../../config/site";

// const CTAButtons = () => {
//   return (
//     <div className="mt-8 flex flex-wrap gap-4">

//       <Button>
//         Hire Me
//       </Button>

//       <a
//         href={site.resume}
//         download
//       >
//         <Button variant="outline">
//           Download CV
//         </Button>
//       </a>

//     </div>
//   );
// };

// export default CTAButtons;

import MagneticButton from "../ui/MagneticButton";

const CTAButtons = () => {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-5">
      <MagneticButton
        className="
          bg-cyan-400
          px-8
          py-4
          font-semibold
          text-black
          transition-all
          duration-300
          hover:shadow-[0_0_30px_rgba(34,211,238,.55)]
        "
      >
        View Projects
      </MagneticButton>

      <MagneticButton
        className="
          border
          border-cyan-400
          bg-white/5
          px-8
          py-4
          font-semibold
          text-cyan-300
          backdrop-blur-md
          transition-all
          duration-300
          hover:bg-cyan-400/10
          hover:shadow-[0_0_25px_rgba(34,211,238,.35)]
        "
      >
        Download Resume
      </MagneticButton>
    </div>
  );
};

export default CTAButtons;