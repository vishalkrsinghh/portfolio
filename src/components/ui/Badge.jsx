const Badge = ({ children }) => {
  return (
    <span className="rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-zinc-300">
      {children}
    </span>
  );
};

export default Badge;