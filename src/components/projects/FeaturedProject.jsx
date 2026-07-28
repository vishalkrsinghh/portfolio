import { motion } from "framer-motion";
import { FaCircleCheck } from "react-icons/fa6";

import Card from "../ui/Card";

import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";
import TechStack from "./TechStack";

const FeaturedProject = ({ project }) => {
  if (!project) return null;

  const {
    title,
    tagline,
    description,
    image,
    technologies = [],
    features = [],
    github,
    live,
  } = project;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 50,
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
        duration: 0.7,
      }}
    >
      <Card
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
        "
      >
        <div
          className="
            grid
            gap-10
            p-8

            lg:grid-cols-2
            lg:items-center
            lg:p-10
          "
        >
          {/* Project Image */}

          <ProjectImage
            image={image}
            title={title}
            featured
          />

          {/* Content */}

          <div>

            <p
              className="
                text-sm
                font-semibold
                uppercase
                tracking-[0.3em]
                text-cyan-400
              "
            >
              {tagline}
            </p>

            <h2
              className="
                mt-3
                text-4xl
                font-bold
                text-white
              "
            >
              {title}
            </h2>

            <p
              className="
                mt-6
                leading-8
                text-slate-300
              "
            >
              {description}
            </p>

            {/* Technologies */}

            <TechStack
              technologies={technologies}
            />

            {/* Features */}

            {features.length > 0 && (
              <div className="mt-8">

                <h4
                  className="
                    mb-4
                    font-semibold
                    text-white
                  "
                >
                  Key Features
                </h4>

                <div className="grid gap-3">

                  {features.map((feature) => (
                    <div
                      key={feature}
                      className="
                        flex
                        items-start
                        gap-3
                      "
                    >
                      <FaCircleCheck
                        className="
                          mt-1
                          shrink-0
                          text-cyan-400
                        "
                      />

                      <span className="text-slate-300">
                        {feature}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            )}

            <ProjectLinks
              github={github}
              live={live}
            />

          </div>
        </div>
      </Card>
    </motion.article>
  );
};

export default FeaturedProject;