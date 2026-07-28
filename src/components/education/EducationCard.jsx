import {
  FaCalendarDays,
  FaGraduationCap,
  FaLocationDot,
} from "react-icons/fa6";

import Card from "../ui/Card";

const EducationCard = ({ education }) => {
  const {
    degree,
    field,
    institution,
    duration,
    location,
    score,
    description,
  } = education;

  return (
    <Card className="rounded-3xl border border-white/10 p-8">
      <div className="flex items-center gap-3 text-cyan-400">
        <FaGraduationCap />
        <span className="font-semibold">{institution}</span>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-white">
        {degree}
      </h3>

      <p className="mt-2 text-slate-400">
        {field}
      </p>

      <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-400">

        <div className="flex items-center gap-2">
          <FaCalendarDays />
          {duration}
        </div>

        <div className="flex items-center gap-2">
          <FaLocationDot />
          {location}
        </div>

      </div>

      <p className="mt-6 leading-7 text-slate-300">
        {description}
      </p>

      {score && (
        <div className="mt-6">
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
            {score}
          </span>
        </div>
      )}
    </Card>
  );
};

export default EducationCard;