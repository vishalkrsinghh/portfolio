import SkillCategory from "./SkillCategory";
import { skillCategories } from "../../config/skills";

const SkillsGrid = () => {
  return (
    <div className="space-y-14">
      {skillCategories.map((category, index) => (
        <SkillCategory
          key={category.title}
          title={category.title}
          skills={category.skills}
          delay={index * 0.15}
        />
      ))}
    </div>
  );
};

export default SkillsGrid;