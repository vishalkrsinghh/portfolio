import { motion } from "framer-motion";
// import {
//   FaBriefcase,
//   FaCalendarAlt,
//   FaLocationDot,
// } from "react-icons/fa6";

import {
  FaBriefcase,
  FaCalendarDays,
  FaLocationDot,
} from "react-icons/fa6";

import Card from "../ui/Card";
import Tag from "../ui/Tag";

const ExperienceCard = ({
  experience,
  index = 0,
}) => {
  const {
    company,
    role,
    duration,
    location,
    type,
    technologies = [],
    responsibilities = [],
  } = experience;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -40 : 40,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
    >
      <Card
        className="
          group
          rounded-3xl
          border
          border-white/10
          bg-white/5
          p-8
          backdrop-blur-md
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-400/40
        "
      >
        {/* Header */}

        <div className="flex flex-wrap items-start justify-between gap-5">

          <div>
            <h3 className="text-2xl font-bold text-white">
              {company}
            </h3>

            <p className="mt-2 text-lg text-cyan-400">
              {role}
            </p>
          </div>

          {type && (
            <Tag>
              {type}
            </Tag>
          )}

        </div>

        {/* Meta */}

        <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-400">

          <div className="flex items-center gap-2">
            {/* <FaCalendarAlt className="text-cyan-400" /> */}
            <FaCalendarDays className="text-cyan-400" />
            <span>{duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaLocationDot className="text-cyan-400" />
            <span>{location}</span>
          </div>

        </div>

        {/* Tech Stack */}

        {technologies.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <Tag key={tech}>
                {tech}
              </Tag>
            ))}
          </div>
        )}

        {/* Responsibilities */}

        <ul className="mt-8 space-y-4">

          {responsibilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-slate-300"
            >
              <FaBriefcase
                className="
                  mt-1
                  shrink-0
                  text-cyan-400
                "
              />

              <span>
                {item}
              </span>
            </li>
          ))}

        </ul>

      </Card>
    </motion.div>
  );
};

export default ExperienceCard;