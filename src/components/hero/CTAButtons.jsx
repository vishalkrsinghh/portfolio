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

import Button from "../ui/Button";
import site from "../../config/site";

const CTAButtons = () => {
  return (
    <div className="mt-8 flex flex-wrap gap-4">

      <Button>
        Hire Me
      </Button>

      <a
        href={site.resume}
        download
      >
        <Button variant="outline">
          Download CV
        </Button>
      </a>

    </div>
  );
};

export default CTAButtons;