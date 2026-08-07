// const Experience = () => {
//   return <section>Experience</section>;
// };

// export default Experience;

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import ExperienceTimeline from "../components/experience/ExperienceTimeline";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden scroll-mt-24 py-24 lg:py-32"
    >
      <Container>
        <SectionTitle
          subtitle="EXPERIENCE"
          title="Professional Journey"
          description="My professional experience across software development, auditing, leadership, and business operations has strengthened my ability to build reliable solutions while understanding real-world business needs."
          centered
        />

        <div className="mt-20">
          <ExperienceTimeline />
        </div>
      </Container>
    </section>
  );
};

export default Experience;