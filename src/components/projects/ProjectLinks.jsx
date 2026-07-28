import {
  FaArrowUpRightFromSquare,
  FaGithub,
} from "react-icons/fa6";

import Button from "../ui/Button";

const ProjectLinks = ({
  github,
  live,
}) => {
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      {github && (
        <Button
          as="a"
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="gap-2"
        >
          <FaGithub className="text-base" />
          <span>GitHub</span>
        </Button>
      )}

      {live && (
        <Button
          as="a"
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-2"
        >
          <FaArrowUpRightFromSquare className="text-sm" />
          <span>Live Demo</span>
        </Button>
      )}
    </div>
  );
};

export default ProjectLinks;