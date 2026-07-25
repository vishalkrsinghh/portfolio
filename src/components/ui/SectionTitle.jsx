const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-8">
      <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
        {subtitle}
      </p>

      <h2 className="mt-2 text-4xl font-bold text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;