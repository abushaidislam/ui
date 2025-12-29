import { motion } from "motion/react";

const experiences = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    description: "Leading development of enterprise-level web applications using React, Node.js, and cloud technologies.",
  },
  {
    year: "2021 - 2023",
    role: "Frontend Developer",
    company: "Digital Solutions Ltd.",
    description: "Developed responsive web applications and implemented modern UI/UX designs for various clients.",
  },
  {
    year: "2019 - 2021",
    role: "Junior Web Developer",
    company: "Creative Studio",
    description: "Collaborated with design teams to create engaging websites and learned full-stack development.",
  },
  {
    year: "2018 - 2019",
    role: "Freelance Developer",
    company: "Self-Employed",
    description: "Built websites for small businesses and startups while completing my studies.",
  },
];

export function Experience() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-[#0a0505] to-black overflow-hidden">
      {/* Background Elements */}
      <motion.div
        className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-[150px]"
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-orange-400 tracking-[0.3em] uppercase text-sm">
            Career Path
          </span>
          <h2 
            className="text-5xl lg:text-7xl font-bold mt-6 text-white"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Work
            <span className="block bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text">
              Experience
            </span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-orange-500/50 via-orange-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-orange-500 border-4 border-black">
                  <div className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-75" />
                </div>

                {/* Content Card */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="p-6 rounded-xl border border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-transparent backdrop-blur-sm hover:border-orange-500/40 transition-all group ml-8 md:ml-0">
                    <div className="text-orange-400 text-sm mb-2">{exp.year}</div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <div className="text-gray-400 mb-3">{exp.company}</div>
                    <p className="text-gray-500">{exp.description}</p>

                    {/* Corner Accent */}
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-orange-500/0 group-hover:border-orange-500/50 rounded-tr-xl transition-all" />
                  </div>
                </div>

                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
