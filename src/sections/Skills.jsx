// const Skills = () => {
//   return <section>Skills</section>;
// };

// export default Skills;

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import SkillsGrid from "../components/skills/SkillsGrid";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden scroll-mt-24 py-24 lg:py-32"
    >
      <Container>
        <SectionTitle
          subtitle="SKILLS"
          title="Technologies I Work With"
          description="A collection of modern technologies, frameworks, and tools I use to build scalable, performant, and user-focused web applications."
          centered
        />

        <div className="mt-16">
          <SkillsGrid />
        </div>
      </Container>
    </section>
  );
};

export default Skills;