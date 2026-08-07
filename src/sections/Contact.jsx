// const Contact = () => {
//   return <section>Contact</section>;
// };

// export default Contact;

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import SectionTitle from "../components/ui/SectionTitle";

import { contact } from "../config/contact";

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-24 py-24">

      <Container>
        <SectionTitle
          subtitle="Get In Touch"
          title="Let's Work Together"
          description="I'm always interested in discussing new opportunities, collaborations, and exciting software projects."
        />

        <Card className="mx-auto max-w-3xl rounded-3xl border border-white/10 p-8">
          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400" />
              <a href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400" />
              {contact.phone}
            </div>

            <div className="flex items-center gap-4">
              <FaLocationDot className="text-cyan-400" />
              {contact.location}
            </div>

            <div className="flex gap-5 pt-4">

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={24} />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={24} />
              </a>

            </div>

          </div>
        </Card>
      </Container>
    </section>
  );
};

export default Contact;