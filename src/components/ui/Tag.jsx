const Tag = ({ children }) => {
  return (
    <span
      className="
      rounded-full
      bg-blue-500/10
      px-4
      py-2
      text-sm
      text-blue-400
      "
    >
      {children}
    </span>
  );
};

export default Tag;

{/* <Tag>React</Tag>

<Tag>MongoDB</Tag>

<Tag>Next.js</Tag> */}