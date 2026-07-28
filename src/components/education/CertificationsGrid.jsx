import { certifications } from "../../config/education";
import CertificationCard from "./CertificationCard";

const CertificationsGrid = () => {
  return (
    <div
      className="
        grid
        gap-8
        md:grid-cols-2
      "
    >
      {certifications.map((certification) => (
        <CertificationCard
          key={certification.id}
          certification={certification}
        />
      ))}
    </div>
  );
};

export default CertificationsGrid;