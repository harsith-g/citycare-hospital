import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Calendar } from "lucide-react";
import { doctors } from "../data/data";

export default function Doctors() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToAppointment = () => {
    document.getElementById("appointments")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="doctors" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal-50 text-teal-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Medical Team
          </span>
          <h2 className="section-title text-gray-900 mb-4">
            Meet Our <span className="gradient-text">Expert Doctors</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Our doctors are handpicked from the nation's top medical institutions. Each specialist brings decades of experience and a deep commitment to patient wellbeing.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="doctor-card group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${doc.name}&size=400&background=1a6fe8&color=fff&bold=true`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-gray-800 text-sm">{doc.rating}</span>
                </div>
                {/* Specialization badge */}
                <div className="absolute bottom-4 left-4 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {doc.specialization}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-gray-900 text-xl mb-1">{doc.name}</h3>
                <p className="text-teal-600 font-semibold text-sm mb-1">{doc.experience} Experience</p>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">{doc.qualification}</p>

                <button
                  onClick={scrollToAppointment}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary-200 hover:-translate-y-0.5"
                >
                  <Calendar size={16} />
                  Book Appointment
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
