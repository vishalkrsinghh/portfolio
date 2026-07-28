import { motion } from "framer-motion";
import Card from "../ui/Card";

const AboutContent = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Who I Am
          </span>

          <h3 className="mb-6 text-2xl font-bold text-white">
            Full Stack Developer Building Modern Web Experiences
          </h3>

          <p className="leading-8 text-slate-300">
            I'm a passionate Full Stack Developer focused on creating
            scalable, high-performance web applications with clean,
            maintainable code. I enjoy transforming ideas into polished,
            user-friendly digital products while continuously learning new
            technologies and best practices.
          </p>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <Card className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            My Journey
          </span>

          <h3 className="mb-6 text-2xl font-bold text-white">
            From Curiosity to Professional Development
          </h3>

          <p className="leading-8 text-slate-300">
            My journey into software development began with curiosity about
            how applications work behind the scenes. Since then, I've built
            projects across frontend and backend technologies, continually
            improving my problem-solving skills and understanding of modern
            software architecture while striving to deliver exceptional user
            experiences.
          </p>
        </Card>
      </motion.div>
    </div>
  );
};

export default AboutContent;