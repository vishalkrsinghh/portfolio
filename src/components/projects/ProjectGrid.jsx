import { projects } from "../../config/projects";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";

const ProjectGrid = () => {
  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <div className="space-y-20">
      {/* Featured Project */}

      {featuredProject && (
        <FeaturedProject
          project={featuredProject}
        />
      )}

      {/* Other Projects */}

      {otherProjects.length > 0 && (
        <div
          className="
            grid
            gap-8

            md:grid-cols-2
          "
        >
          {otherProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectGrid;