import useMousePosition from "../hooks/useMousePosition";

const Spotlight = () => {
  const { x, y } = useMousePosition();

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(
          500px circle at ${x}px ${y}px,
          rgba(59,130,246,.15),
          transparent 70%
        )`,
      }}
    />
  );
};

export default Spotlight;