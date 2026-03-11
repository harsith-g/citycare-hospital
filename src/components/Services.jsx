import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { services } from "../data/data";

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 relative overflow-hidden" style={{
      background: "linear-gradient(135deg, #0a1f4e 0%, #0e3d6e 50%, #0b4d4a 100%)"
    }}>
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
          ref={ref}
        >
          <span className="inline-block bg-white/10 text-teal-300 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-white/20">
            Our Services
          </span>
          <h2 className="section-title text-white mb-4">
            Comprehensive <span className="text-teal-300">Healthcare Services</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            From emergency care to routine checkups, we provide end-to-end medical services under one roof.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group glass-card p-6 hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">{s.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="glass-card p-6 bg-gradient-to-br from-teal-500/30 to-cyan-500/20 border-teal-400/30 flex flex-col justify-between"
          >
            <div>
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="font-display font-bold text-white text-lg mb-2">Need Help?</h3>
              <p className="text-white/70 text-sm">Our care coordinators are available 24/7 to guide you.</p>
            </div>
            <a
              href="tel:+918000000000"
              className="mt-6 block text-center bg-teal-500 hover:bg-teal-400 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
            >
              Call Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
