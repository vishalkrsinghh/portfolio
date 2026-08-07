// const Project = () => {
//   return <section>Project</section>;
// };

// export default Project;.
import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import ProjectGrid from "../components/projects/ProjectGrid";

const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-24 py-24"
    >

 
      <Container>

        <SectionTitle
          subtitle="Projects"
          title="Featured Projects"
          description="A selection of applications demonstrating my expertise in full-stack development, modern web technologies, scalable architecture, and user-focused design."
        />

        <ProjectGrid />

      </Container>
    </section>
  );
};

export default Projects;