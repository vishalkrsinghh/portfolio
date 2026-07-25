const IconButton = ({
  children,
  href = "#",
}) => {
  return (
    <a
      href={href}
      className="
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-full
      border
      border-zinc-700
      transition-all
      duration-300
      hover:scale-110
      hover:border-blue-500
      "
    >
      {children}
    </a>
  );
};

export default IconButton;