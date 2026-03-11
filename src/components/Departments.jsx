import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { departments } from "../data/data";

export default function Departments() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="departments" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Our Specialties
          </span>
          <h2 className="section-title text-gray-900 mb-4">
            World-Class <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            From complex cardiac procedures to gentle pediatric care — our specialised departments are equipped with the latest technology and staffed by India's finest clinicians.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, i) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`dept-card bg-gradient-to-br ${dept.color} group cursor-pointer`}
            >
              <div className={`w-14 h-14 rounded-2xl ${dept.accent} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {dept.icon}
              </div>
              <h3 className="font-display font-bold text-gray-900 text-lg mb-2">{dept.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{dept.desc}</p>
              <div className="flex items-center gap-1 text-primary-600 font-medium text-sm group-hover:gap-2 transition-all duration-300">
                Learn More <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
