import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export function GlowButton({ children, variant = "primary", onClick }: GlowButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative px-8 py-4 rounded-xl font-medium overflow-hidden
        transition-all duration-300
        ${isPrimary 
          ? 'text-black' 
          : 'text-white'
        }
      `}
    >
      {/* Glassmorphism Background */}
      <div className={`
        absolute inset-0 backdrop-blur-sm
        ${isPrimary 
          ? 'bg-gradient-to-r from-orange-400 to-orange-500' 
          : 'bg-white/5 border border-orange-500/30'
        }
      `} />

      {/* Animated Glow Effect */}
      {isPrimary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500 opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        animate={{
          x: ['-200%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "linear",
        }}
      />

      {/* Glow Shadow */}
      <div className={`
        absolute inset-0 blur-xl opacity-50
        ${isPrimary 
          ? 'bg-gradient-to-r from-orange-400 to-orange-500' 
          : 'bg-orange-500/20'
        }
        -z-10
      `} />

      {/* Button Text */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {isPrimary && (
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="inline-block"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <path
              d="M7 4L14 10L7 16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        )}
      </span>

      {/* Corner Accents for Primary */}
      {isPrimary && (
        <>
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white/50" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white/50" />
        </>
      )}
    </motion.button>
  );
}