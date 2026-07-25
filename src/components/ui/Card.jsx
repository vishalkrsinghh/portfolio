// const Card = ({ children, className = "" }) => {
//   return (
//     <div
//       className={`
//         rounded-3xl
//         border
//         border-zinc-800
//         bg-zinc-900/80
//         backdrop-blur-xl
//         p-6
//         shadow-lg
//         transition-all
//         duration-300
//         hover:-translate-y-1
//         hover:border-blue-500/40
//         ${className}
//       `}
//     >
//       {children}
//     </div>
//   );
// };

// export default Card;

const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
      rounded-[28px]
      border
      p-6
      transition-all
      duration-300
      hover:-translate-y-1
      ${className}
      `}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
        boxShadow: "var(--shadow)"
      }}
    >
      {children}
    </div>
  );
};

export default Card;