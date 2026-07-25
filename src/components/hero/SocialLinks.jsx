import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const SocialLinks = () => {
  return (
    <div className="mt-8 flex gap-5 text-2xl">

      <a href="#">
        <FaGithub />
      </a>

      <a href="#">
        <FaLinkedin />
      </a>

      <a href="#">
        <FaEnvelope />
      </a>

    </div>
  );
};

export default SocialLinks;