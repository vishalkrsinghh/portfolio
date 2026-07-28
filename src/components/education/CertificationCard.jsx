import { FaAward, FaCalendarDays } from "react-icons/fa6";

import Card from "../ui/Card";
import Tag from "../ui/Tag";

const CertificationCard = ({ certification }) => {
  const {
    title,
    issuer,
    year,
    credential,
    skills = [],
  } = certification;

  return (
    <Card
      className="
        h-full
        rounded-3xl
        border
        border-white/10
        p-6
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-cyan-400/40
      "
    >
      <div className="flex items-center gap-3 text-cyan-400">
        <FaAward />
        <span className="font-semibold">{issuer}</span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-white">
        {title}
      </h3>

      <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
        <FaCalendarDays />
        {year}
      </div>

      {credential && (
        <p className="mt-3 text-sm text-slate-500">
          Credential: {credential}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>
    </Card>
  );
};

export default CertificationCard;