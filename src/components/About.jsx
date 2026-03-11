import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";
import { stats } from "../data/data";

function Counter({ value }) {
  return (
    <span className="font-display font-bold text-4xl gradient-text">{value}</span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-3xl overflow-hidden h-64 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=400&fit=crop"
                  alt="Hospital building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=300&fit=crop"
                  alt="Medical team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=300&fit=crop"
                  alt="ICU"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-4 border border-gray-100">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">★</span>
              </div>
              <div>
                <div className="font-bold text-gray-900 text-lg">NABH Accredited</div>
                <div className="text-gray-500 text-sm">National Certification</div>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="pt-8 lg:pt-0"
          >
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              About Us
            </span>
            <h2 className="section-title text-gray-900 mb-6">
              A Legacy of Healing &
              <span className="gradient-text"> Excellence</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 1999, CityCare Multispeciality Hospital has grown from a 50-bed facility into one of the region's most trusted healthcare institutions. With over 25 years of service, we have touched the lives of more than 50,000 families with compassionate, world-class medical care.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "NABH Accredited Facility",
                "ISO 9001:2015 Certified",
                "24/7 Emergency Services",
                "300+ Bed Capacity",
                "Advanced Robotic Surgery",
                "Dedicated ICU Floors",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-teal-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Mission / Vision */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-primary-50 rounded-2xl p-5">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-bold text-primary-800 mb-1">Our Mission</h4>
                <p className="text-primary-700 text-sm">To deliver affordable, patient-centered healthcare with clinical excellence.</p>
              </div>
              <div className="bg-teal-50 rounded-2xl p-5">
                <div className="text-2xl mb-2">🌟</div>
                <h4 className="font-bold text-teal-800 mb-1">Our Vision</h4>
                <p className="text-teal-700 text-sm">To be the most trusted multispeciality hospital in the region by 2030.</p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <Counter value={s.value} />
                  <div className="text-gray-500 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
