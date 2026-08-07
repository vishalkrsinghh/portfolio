import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

import EducationTimeline from "../components/education/EducationTimeline";
import CertificationsGrid from "../components/education/CertificationsGrid";

const Education = () => {
  return (
    <section id="education" className="scroll-mt-24 py-24">
    
      <Container>
        <SectionTitle
          subtitle="Learning"
          title="Education & Certifications"
          description="Academic background and professional certifications that support my software development journey."
        />

        <EducationTimeline />

        <div className="mt-20">
          <SectionTitle
            subtitle="Certificates"
            title="Professional Certifications"
          />

          <CertificationsGrid />
        </div>
      </Container>
    </section>
  );
};

export default Education;