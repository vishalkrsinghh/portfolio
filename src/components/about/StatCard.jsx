import { motion } from "framer-motion";
import Card from "../ui/Card";

const StatCard = ({
  value,
  label,
  icon: Icon,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <Card className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10">
        {Icon && (
          <div className="mb-4 rounded-xl bg-cyan-500/10 p-3 text-cyan-400 transition-colors duration-300 group-hover:bg-cyan-500/20">
            <Icon size={26} />
          </div>
        )}

        <h3 className="text-3xl font-bold text-white">
          {value}
        </h3>

        <p className="mt-2 text-sm tracking-wide text-slate-400 uppercase">
          {label}
        </p>
      </Card>
    </motion.div>
  );
};

export default StatCard;