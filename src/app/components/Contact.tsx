import { motion } from "motion/react";

export function Contact() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-orange-400 tracking-[0.3em] uppercase text-sm">
            Get In Touch
          </span>
          <h2 
            className="text-5xl lg:text-7xl font-bold mt-6 text-white"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Let's Work
            <span className="block bg-gradient-to-r from-orange-400 to-orange-300 text-transparent bg-clip-text">
              Together
            </span>
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-gray-400 mb-8">
                Feel free to reach out for collaborations or just a friendly hello!
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                  label: "Email",
                  value: "hello@alexchen.dev",
                },
                {
                  icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                  label: "Phone",
                  value: "+1 (555) 123-4567",
                },
                {
                  icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
                  label: "Location",
                  value: "San Francisco, CA",
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm hover:border-orange-500/40 transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm mb-1">{item.label}</div>
                    <div className="text-white">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((social) => (
                  <motion.button
                    key={social}
                    whileHover={{ y: -5, scale: 1.1 }}
                    className="w-12 h-12 rounded-lg border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm hover:border-orange-500/50 hover:bg-orange-500/10 transition-all flex items-center justify-center text-orange-400"
                  >
                    <span className="text-xs font-bold">{social[0]}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6">
              <div>
                <label className="block text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm text-white placeholder:text-gray-600 focus:border-orange-500/50 focus:outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm text-white placeholder:text-gray-600 focus:border-orange-500/50 focus:outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 mb-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="Your message..."
                  className="w-full px-4 py-3 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm text-white placeholder:text-gray-600 focus:border-orange-500/50 focus:outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-orange-400 to-orange-500 text-black font-bold hover:from-orange-300 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
