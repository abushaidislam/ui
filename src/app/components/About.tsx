import { motion } from "motion/react";

export function About() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 140, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 140, 0, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-orange-400 tracking-[0.3em] uppercase text-sm">
              About Me
            </span>
            <h2 
              className="text-5xl lg:text-7xl font-bold mt-6 mb-8 text-white"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Turning Ideas Into
              <span className="block bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text">
                Digital Reality
              </span>
            </h2>
            
            <div className="space-y-4 text-gray-400 text-lg">
              <p>
                I'm a passionate web developer with over 5 years of experience crafting 
                exceptional digital experiences. My expertise spans across modern frontend 
                frameworks, backend technologies, and creative design.
              </p>
              <p>
                I specialize in building scalable web applications that not only look 
                stunning but also deliver seamless user experiences. From concept to 
                deployment, I ensure every project meets the highest standards.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm">
                <div className="text-3xl font-bold text-orange-400 mb-2">200+</div>
                <div className="text-gray-500">Projects Completed</div>
              </div>
              <div className="p-6 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm">
                <div className="text-3xl font-bold text-orange-400 mb-2">50+</div>
                <div className="text-gray-500">Happy Clients</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {[
              { skill: "Frontend Development", level: 95 },
              { skill: "Backend Development", level: 85 },
              { skill: "UI/UX Design", level: 90 },
              { skill: "Mobile Development", level: 80 },
            ].map((item, index) => (
              <div key={item.skill}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{item.skill}</span>
                  <span className="text-orange-400">{item.level}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-500"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
