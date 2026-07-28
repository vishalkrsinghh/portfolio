import Tag from "../ui/Tag";

const TechStack = ({
  technologies = [],
}) => {
  if (!technologies.length) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {technologies.map((tech) => (
        <Tag
          key={tech}
          className="
            transition-all
            duration-300
            hover:border-cyan-400/50
            hover:bg-cyan-500/10
          "
        >
          {tech}
        </Tag>
      ))}
    </div>
  );
};

export default TechStack;