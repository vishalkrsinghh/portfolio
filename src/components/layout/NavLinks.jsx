// import { navigation } from "../../config/navigation";

// const NavLinks = ({
//   activeSection,
//   onClick,
// }) => {
//   return (
//     <nav className="flex items-center gap-8">
//       {navigation.map((item) => (
//         <a
//           key={item.id}
//           href={item.href}
//           onClick={onClick}
//           className={`
//             relative
//             transition-colors
//             duration-300
//             hover:text-cyan-400
//             ${
//               activeSection === item.href.substring(1)
//                 ? "text-cyan-400"
//                 : "text-slate-300"
//             }
//           `}
//         >
//           {item.label}

//           <span
//             className={`
//               absolute
//               -bottom-2
//               left-0
//               h-[2px]
//               bg-cyan-400
//               transition-all
//               duration-300
//               ${
//                 activeSection === item.href.substring(1)
//                   ? "w-full"
//                   : "w-0"
//               }
//             `}
//           />
//         </a>
//       ))}
//     </nav>
//   );
// };

// export default NavLinks;

// import { navigation } from "../../config/navigation";

// const NavLinks = ({
//   activeSection,
//   onClick,
// }) => {
//   return (
//     <nav className="flex items-center gap-8">
//       {navigation.map((item) => {
//         const sectionId = item.href.slice(1);
//         const isActive =
//           activeSection === sectionId;

//         return (
//           <a
//             key={item.id}
//             href={item.href}
//             onClick={onClick}
//             className="
//               group
//               relative
//               py-2
//               text-sm
//               font-medium
//               transition-colors
//               duration-300
//             "
//           >
//             <span
//               className={
//                 isActive
//                   ? "text-cyan-400"
//                   : "text-slate-300 group-hover:text-cyan-400"
//               }
//             >
//               {item.label}
//             </span>

//             <span
//               className={`
//                 absolute
//                 bottom-0
//                 left-0
//                 h-0.5
//                 bg-cyan-400
//                 rounded-full
//                 transition-all
//                 duration-300
//                 ${
//                   isActive
//                     ? "w-full"
//                     : "w-0 group-hover:w-full"
//                 }
//               `}
//             />
//           </a>
//         );
//       })}
//     </nav>
//   );
// };

// export default NavLinks;

import { navigation } from "../../config/navigation";
import scrollToSection from "../../utils/scrollToSection";
import { useNavigation } from "../../providers/NavigationContext";

const NavLinks = ({
  activeSection,
  onClick,
}) => {
    const { setActiveSection } = useNavigation();
  return (
    <nav className="flex items-center gap-8">
      {navigation.map((item) => {
        const sectionId = item.href.substring(1);
        const isActive = activeSection === sectionId;

        return (
          <button
            key={item.id}
            type="button"

            onClick={() => {
    setActiveSection(sectionId);   // highlight immediately
    scrollToSection(sectionId);

    if (onClick) onClick();
}}

            // onClick={() => {
            //   scrollToSection(sectionId);

            //   if (onClick) onClick();
            // }}
            className="
              group
              relative
              py-2
              text-sm
              font-medium
              transition-colors
              duration-300
            "
          >
            <span
              className={
                isActive
                  ? "text-cyan-400"
                  : "text-slate-300 group-hover:text-cyan-400"
              }
            >
              {item.label}
            </span>

            <span
              className={`
                absolute
                bottom-0
                left-0
                h-0.5
                rounded-full
                bg-cyan-400
                transition-all
                duration-300
                ${
                  isActive
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }
              `}
            />
          </button>
        );
      })}
    </nav>
  );
};

export default NavLinks;