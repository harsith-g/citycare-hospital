import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { facilities } from "../data/data";

export default function Facilities() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="facilities" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal-50 text-teal-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Infrastructure
          </span>
          <h2 className="section-title text-gray-900 mb-4">
            World-Class <span className="gradient-text">Facilities</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Equipped with the latest medical technology to ensure accurate diagnosis and superior treatment outcomes.
          </p>
        </motion.div>

        {/* Facilities grid with hero image */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {facilities.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="group flex items-start gap-4 p-5 rounded-2xl hover:bg-primary-50 transition-all duration-300 border border-transparent hover:border-primary-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-teal-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{f.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Side image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl sticky top-24"
          >
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=700&fit=crop"
              alt="Hospital Facility"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent flex items-end p-6">
              <div>
                <h3 className="font-display font-bold text-white text-xl mb-1">State-of-the-Art Infrastructure</h3>
                <p className="text-white/70 text-sm">Built to international hospital standards</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
