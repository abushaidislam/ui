import { motion } from "motion/react";
import { FloatingParticles } from "./FloatingParticles";
import { GlowButton } from "./GlowButton";
import profileImage from "figma:asset/72e6c6a92c7c056b997a415032dd7568f14b54de.png";

export function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-[#1a0f0a] to-black">
      {/* Background Glow Effects */}
      <motion.div
        className="absolute top-1/2 right-1/4 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255, 140, 0, 0.3) 0%, rgba(255, 100, 0, 0.1) 30%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 140, 0, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 140, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8 lg:pr-12"
          >
            {/* Next Generation Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                <span className="text-orange-300 text-sm tracking-[0.2em] uppercase">Next-Generation Developer</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-6xl lg:text-8xl uppercase tracking-tight"
                style={{ 
                  fontFamily: 'var(--font-family-heading)',
                  lineHeight: '0.9',
                }}
              >
                <span className="block text-gray-300">Personal</span>
                <span className="block text-gray-300">Portfolio</span>
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl lg:text-6xl uppercase tracking-tight"
                style={{ 
                  fontFamily: 'var(--font-family-heading)',
                  lineHeight: '0.9',
                }}
              >
                <span className="block text-gray-300">For A</span>
                <span className="block bg-gradient-to-r from-orange-400 via-orange-300 to-orange-400 text-transparent bg-clip-text">
                  Web Developer
                </span>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-gray-400 text-lg max-w-xl"
            >
              Crafting next-generation digital experiences with cutting-edge technologies 
              and creative innovation. Building the future, one line of code at a time.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <GlowButton variant="primary">View Projects</GlowButton>
              <GlowButton variant="secondary">Get in Touch</GlowButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex gap-12 pt-8"
            >
              <div>
                <div 
                  className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text"
                  style={{ fontFamily: 'var(--font-family-heading)' }}
                >
                  200+
                </div>
                <div className="text-gray-500 text-sm mt-1">Projects</div>
              </div>
              <div>
                <div 
                  className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text"
                  style={{ fontFamily: 'var(--font-family-heading)' }}
                >
                  5+
                </div>
                <div className="text-gray-500 text-sm mt-1">Years Experience</div>
              </div>
              <div>
                <div 
                  className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text"
                  style={{ fontFamily: 'var(--font-family-heading)' }}
                >
                  50+
                </div>
                <div className="text-gray-500 text-sm mt-1">Happy Clients</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Large Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="relative lg:h-[700px] h-[500px]"
          >
            {/* Main Image Container with Glow */}
            <div className="relative h-full">
              {/* Rotating Ring Behind Image */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <div 
                  className="w-full h-full rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0%, rgba(255, 140, 0, 0.3) 25%, transparent 50%, rgba(255, 140, 0, 0.3) 75%, transparent 100%)',
                  }}
                />
              </motion.div>

              {/* Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-orange-400/20 to-transparent rounded-[3rem] blur-3xl" />
              
              {/* Image Frame */}
              <motion.div 
                className="relative h-full rounded-[3rem] overflow-hidden border-2 border-orange-500/30"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated Border Gradient */}
                <div className="absolute inset-0 rounded-[3rem] p-[2px]">
                  <motion.div
                    className="absolute inset-0 rounded-[3rem]"
                    style={{
                      background: 'linear-gradient(45deg, #ff8c00, #ffa500, #ff6b00, #ff8c00)',
                      backgroundSize: '300% 300%',
                    }}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>

                {/* Main Image */}
                <div className="relative h-full rounded-[3rem] overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                  <img 
                    src={profileImage} 
                    alt="Developer Portrait" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  
                  {/* Orange Glow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-purple-500/10 mix-blend-overlay" />
                </div>
              </motion.div>

              {/* Floating Accent Elements */}
              <motion.div
                className="absolute -top-8 -right-8"
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-32 h-32 rounded-3xl border-2 border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-transparent backdrop-blur-sm rotate-12" />
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -left-8"
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-24 h-24 rounded-full border-2 border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-transparent backdrop-blur-sm" />
              </motion.div>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-orange-400/50 rounded-tr-[3rem]" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-orange-400/50 rounded-bl-[3rem]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-orange-400 text-sm">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-orange-500/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-orange-400 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}