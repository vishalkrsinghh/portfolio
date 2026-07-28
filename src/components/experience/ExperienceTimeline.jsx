// import { experiences } from "../../config/experience";

// import ExperienceCard from "./ExperienceCard";
// import TimelineDot from "./TimelineDot";

// const ExperienceTimeline = () => {
//     return (
//         <div className="relative mx-auto max-w-5xl">
//             {/* Vertical Timeline Line */}

//             {/* <div
//                 className="
//           absolute
//           left-2.5
//           top-0
//           h-full
//           w-px
//           bg-gradient-to-b
//           from-cyan-400/80
//           via-cyan-400/30
//           to-transparent
//           lg:left-1/2
//           lg:-translate-x-1/2
//         "
//             /> */}
//             <div
//                 className="
//     absolute
//     top-0
//     bottom-0
//     left-[10px]
//     w-px
//     bg-gradient-to-b
//     from-cyan-400/80
//     via-cyan-400/30
//     to-transparent

//     lg:left-1/2
//     lg:-translate-x-1/2
//   "
//             />

//             <div className="space-y-14">
//                 {experiences.map((experience, index) => (
//                     <div
//                         key={`${experience.company}-${index}`}
//                         className="
//               relative
//               grid
//               grid-cols-[20px_1fr]
//               gap-6
//             lg:grid-cols-[1fr_auto_1fr]
//               lg:gap-12
//             "
//                     >
//                         {/* Left Side */}

//                         <div
//                             className={
//                                 index % 2 === 0
//                                     ? "hidden lg:block"
//                                     : "hidden lg:block lg:order-3"
//                             }
//                         >
//                             {index % 2 !== 0 && (
//                                 <ExperienceCard
//                                     experience={experience}
//                                     index={index}
//                                 />
//                             )}
//                         </div>

//                         {/* Timeline */}

//                         {/* <div
//               className="
//                 relative
//                 z-10
//                 flex
//                 justify-center
//               "
//             > */}
//                         <div
//                             className="
//     relative
//     z-10
//     flex
//     items-start
//     justify-center
//     w-5
//     mx-auto
//   "
//                         >
//                             <TimelineDot />
//                         </div>

//                         {/* Right Side */}

//                         <div
//                             className={
//                                 index % 2 === 0
//                                     ? "lg:order-3"
//                                     : ""
//                             }
//                         >
//                             {index % 2 === 0 ? (
//                                 <ExperienceCard
//                                     experience={experience}
//                                     index={index}
//                                 />
//                             ) : (
//                                 <div className="lg:hidden">
//                                     <ExperienceCard
//                                         experience={experience}
//                                         index={index}
//                                     />
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default ExperienceTimeline;

import { experiences } from "../../config/experience";

import ExperienceCard from "./ExperienceCard";
import TimelineDot from "./TimelineDot";

const ExperienceTimeline = () => {
  return (
    <div className="relative mx-auto max-w-6xl">
      {/* Timeline Line */}

      <div
        className="
          absolute
          top-0
          bottom-0
          left-[10px]
          w-px
          bg-gradient-to-b
          from-cyan-400/80
          via-cyan-400/30
          to-transparent

          lg:left-1/2
          lg:-translate-x-1/2
        "
      />

      <div className="space-y-16">
        {experiences.map((experience, index) => (
          <div
            key={`${experience.company}-${index}`}
            className="
              relative

              grid
              grid-cols-[20px_1fr]
              gap-x-6

              lg:grid-cols-[1fr_20px_1fr]
              lg:gap-x-12
              items-start
            "
          >
            {/* LEFT COLUMN */}

            <div className="hidden lg:block">
              {index % 2 !== 0 && (
                <ExperienceCard
                  experience={experience}
                  index={index}
                />
              )}
            </div>

            {/* TIMELINE */}

            <div className="relative flex justify-center">
              <TimelineDot />
            </div>

            {/* RIGHT COLUMN */}

            <div className="hidden lg:block">
              {index % 2 === 0 && (
                <ExperienceCard
                  experience={experience}
                  index={index}
                />
              )}
            </div>

            {/* MOBILE CARD */}

            <div className="lg:hidden">
              <ExperienceCard
                experience={experience}
                index={index}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;