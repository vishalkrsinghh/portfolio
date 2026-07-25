// const Button = ({ children, className = "", ...props }) => {
//   return (
//     <button
//       className={`
//         rounded-xl
//         bg-blue-600
//         px-6
//         py-3
//         font-medium
//         text-white
//         transition-all
//         duration-300
//         hover:bg-blue-700
//         ${className}
//       `}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// };

// export default Button;

import { cn } from "../../utils/cn";

const variants = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white",

  outline:
    "border border-zinc-700 hover:bg-zinc-800 text-white",

  ghost:
    "hover:bg-zinc-800 text-zinc-300",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  return (
    <button
      className={cn(
        "rounded-xl px-6 py-3 font-medium transition-all duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};


{/* <Button>Primary</Button>

<Button variant="outline">
  Resume
</Button>

<Button variant="ghost">
  Contact
</Button> */}

export default Button;