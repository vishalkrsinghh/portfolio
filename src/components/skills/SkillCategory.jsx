import { motion } from "framer-motion";
import SkillCard from "./SkillCard";

const SkillCategory = ({
  title,
  skills = [],
  delay = 0,
}) => {
  return (
    <div>
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.5,
          delay,
        }}
        className="mb-6 text-xl font-semibold text-white"
      >
        {title}
      </motion.h3>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.name}
            {...skill}
            delay={delay + index * 0.05}
          />
        ))}
      </div>
    </div>
  );
};

export default SkillCategory;