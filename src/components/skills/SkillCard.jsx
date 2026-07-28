import { motion } from "framer-motion";
import Card from "../ui/Card";

const SkillCard = ({
  icon: Icon,
  name,
  color = "text-cyan-400",
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
      }}
      viewport={{ once: true }}
    >
      <Card
        className="
          group
          flex
          items-center
          gap-4
          rounded-2xl
          border
          border-white/10
          bg-white/5
          p-5
          backdrop-blur-md
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-400/40
        "
      >
        <div
          className={`
            ${color}
            rounded-xl
            bg-white/5
            p-3
            transition-transform
            duration-300
            group-hover:scale-110
          `}
        >
          <Icon size={28} />
        </div>

        <h3 className="font-medium text-white">
          {name}
        </h3>
      </Card>
    </motion.div>
  );
};

export default SkillCard;