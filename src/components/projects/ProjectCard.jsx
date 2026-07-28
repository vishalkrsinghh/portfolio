import { motion } from "framer-motion";

import Card from "../ui/Card";

import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";
import TechStack from "./TechStack";

const ProjectCard = ({
  project,
  index = 0,
}) => {
  const {
    title,
    tagline,
    description,
    image,
    github,
    live,
    technologies,
  } = project;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
    >
      <Card
        className="
          h-full
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-md
          transition-all
          duration-300
          hover:-translate-y-2
          hover:border-cyan-400/40
        "
      >
        <ProjectImage
          image={image}
          title={title}
        />

        <div className="p-7">
          <p
            className="
              text-sm
              uppercase
              tracking-widest
              text-cyan-400
            "
          >
            {tagline}
          </p>

          <h3
            className="
              mt-2
              text-2xl
              font-bold
              text-white
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-4
              leading-7
              text-slate-300
            "
          >
            {description}
          </p>

          <TechStack
            technologies={technologies}
          />

          <ProjectLinks
            github={github}
            live={live}
          />
        </div>
      </Card>
    </motion.article>
  );
};

export default ProjectCard;