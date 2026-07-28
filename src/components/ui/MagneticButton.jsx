import { motion, useMotionValue, useSpring } from "framer-motion";

const MagneticButton = ({
    children,
    className = "",
    onClick,
}) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const x = useSpring(mouseX, {
        stiffness: 220,
        damping: 18,
    });

    const y = useSpring(mouseY, {
        stiffness: 220,
        damping: 18,
    });

    const handleMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const dx =
            e.clientX - rect.left - rect.width / 2;

        const dy =
            e.clientY - rect.top - rect.height / 2;

        mouseX.set(dx * 0.18);
        mouseY.set(dy * 0.18);
    };

    const handleLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.button
            onClick={onClick}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ x, y }}
            whileTap={{ scale: 0.95 }}
            className={`relative overflow-hidden rounded-full ${className}`}
        >
            {children}
            <motion.div
                initial={{ x: "-120%" }}
                whileHover={{ x: "220%" }}
                transition={{
                    duration: 0.9,
                    ease: "easeInOut",
                }}
                className="
    pointer-events-none
    absolute
    inset-y-0
    left-0
    w-10
    -skew-x-12
    bg-white/30
    blur-md
  "
            />
        </motion.button>
    );
};

export default MagneticButton;