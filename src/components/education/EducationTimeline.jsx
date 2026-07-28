import { education } from "../../config/education";

import EducationCard from "./EducationCard";

const EducationTimeline = () => {
  return (
    <div className="space-y-8">
      {education.map((item) => (
        <EducationCard
          key={item.id}
          education={item}
        />
      ))}
    </div>
  );
};

export default EducationTimeline;