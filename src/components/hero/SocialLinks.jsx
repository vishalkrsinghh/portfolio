// import {
//   FaGithub,
//   FaLinkedin,
//   FaEnvelope,
// } from "react-icons/fa";

// const SocialLinks = () => {
//   return (
//     <div className="mt-8 flex gap-5 text-2xl">

//       <a href="#">
//         <FaGithub />
//       </a>

//       <a href="#">
//         <FaLinkedin />
//       </a>

//       <a href="#">
//         <FaEnvelope />
//       </a>

//     </div>
//   );
// };

// export default SocialLinks;

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import IconButton from "../ui/IconButton";
import site from "../../config/site";

const SocialLinks = () => {
  return (
    <div className="mt-8 flex gap-4">

      <IconButton href={site.github}>
        <FaGithub size={20} />
      </IconButton>

      <IconButton href={site.linkedin}>
        <FaLinkedin size={20} />
      </IconButton>

      <IconButton href={`mailto:${site.email}`}>
        <FaEnvelope size={20} />
      </IconButton>

    </div>
  );
};

export default SocialLinks;