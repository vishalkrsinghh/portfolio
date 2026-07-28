import { motion } from "framer-motion";

const ProjectImage = ({
  image,
  title,
  featured = false,
}) => {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-slate-900
      "
    >
      {/* Featured Badge */}

      {featured && (
        <div
          className="
            absolute
            left-5
            top-5
            z-20
            rounded-full
            bg-cyan-500
            px-4
            py-1
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-black
          "
        >
          Featured
        </div>
      )}

      {/* Gradient Overlay */}

      <div
        className="
          absolute
          inset-0
          z-10
          bg-gradient-to-t
          from-black/70
          via-black/20
          to-transparent
          opacity-70
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Image */}

      <motion.img
        src={image}
        alt={title}
        loading="lazy"
        className="
          aspect-video
          h-full
          w-full
          object-cover
        "
        whileHover={{
          scale: 1.08,
        }}
        transition={{
          duration: 0.4,
        }}
      />
    </div>
  );
};

export default ProjectImage;