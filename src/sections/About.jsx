// const About = () => {
//   return <section>About</section>;
// };

// export default About;

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import AboutContent from "../components/about/AboutContent";
import AboutStats from "../components/about/AboutStats";

const About = () => {
  return (

     <section
      id="about"
      className="relative overflow-hidden scroll-mt-24 py-24 lg:py-32"
    > 
      <Container>
        <SectionTitle
          subtitle="ABOUT ME"
          title="Building Scalable Digital Experiences"
          description="I'm passionate about building modern, scalable web applications with clean architecture, intuitive user experiences, and high-performance solutions."
          centered
        />

        <div className="mt-16">
          <AboutContent />
        </div>

        <AboutStats />
      </Container>
    </section>
  );
};

export default About;