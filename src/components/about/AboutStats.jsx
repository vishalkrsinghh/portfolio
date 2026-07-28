import {
  FaBriefcase,
  FaCode,
  FaLaptopCode,
  FaAward,
} from "react-icons/fa";

import StatCard from "./StatCard";

const stats = [
  {
    value: "3+",
    label: "Years Experience",
    icon: FaBriefcase,
  },
  {
    value: "20+",
    label: "Projects Built",
    icon: FaLaptopCode,
  },
  {
    value: "15+",
    label: "Technologies",
    icon: FaCode,
  },
  {
    value: "5+",
    label: "Certifications",
    icon: FaAward,
  },
];

const AboutStats = () => {
  return (
    <div className="mt-16 grid grid-cols-2 gap-5 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard
          key={stat.label}
          {...stat}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
};

export default AboutStats;