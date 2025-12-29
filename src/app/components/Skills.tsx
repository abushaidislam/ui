import { motion } from "motion/react";

const skills = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "GraphQL", category: "API" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Git", category: "Tools" },
  { name: "Figma", category: "Design" },
];

export function Skills() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-[#0a0505] to-black overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-orange-400 tracking-[0.3em] uppercase text-sm">
            Expertise
          </span>
          <h2 
            className="text-5xl lg:text-7xl font-bold mt-6 text-white"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Technical
            <span className="block bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text">
              Skills
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group relative p-6 rounded-xl border border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-transparent backdrop-blur-sm hover:border-orange-500/40 transition-all cursor-default"
            >
              {/* Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-orange-500/5 rounded-xl transition-all" />
              
              <div className="relative">
                <div className="text-xs text-orange-400/70 mb-2">{skill.category}</div>
                <div className="text-xl font-bold text-white">{skill.name}</div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-orange-500/0 group-hover:border-orange-500/50 rounded-tr-xl transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
