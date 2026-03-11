import { motion } from "framer-motion";
import { Phone, Calendar, ChevronDown, Shield, Clock, Award } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" } }) };

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a1f4e 0%, #0e3d6e 35%, #0d5c6e 65%, #0b4d4a 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(45,212,191,0.2) 0%, transparent 50%)`
        }} />
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 200" fill="none">
          <path d="M0 200L1440 200L1440 100C1200 180 900 30 600 120C300 210 100 60 0 100Z" fill="rgba(255,255,255,0.05)" />
        </svg>
      </div>

      {/* Animated circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-pulse-slow" />

      {/* Medical cross pattern */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block opacity-5">
        <svg width="400" height="400" viewBox="0 0 400 400">
          <rect x="150" y="0" width="100" height="400" rx="20" fill="white" />
          <rect x="0" y="150" width="400" height="100" rx="20" fill="white" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Trusted by 50,000+ patients</span>
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
          >
            CityCare
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
              Multispeciality
            </span>
            Hospital
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-xl text-white/70 font-light mb-8 max-w-lg leading-relaxed"
          >
            Advanced Care For A Healthier Tomorrow — where compassion meets cutting-edge medicine.
          </motion.p>

          {/* Emergency Banner */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="inline-flex items-center gap-3 bg-red-500/20 border border-red-400/30 backdrop-blur-sm rounded-2xl px-5 py-3 mb-8"
          >
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-red-400 animate-ping absolute" />
              <div className="w-3 h-3 rounded-full bg-red-400" />
            </div>
            <span className="text-white font-medium">Emergency 24/7:</span>
            <a href="tel:+918000000000" className="text-red-300 font-bold hover:text-red-200 transition-colors">
              +91-8000000000
            </a>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo("appointments")}
              className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-2xl shadow-2xl shadow-teal-500/30 hover:shadow-teal-400/40 transition-all duration-300 hover:-translate-y-1"
            >
              <Calendar size={18} />
              Book Appointment
            </button>
            <a
              href="tel:+918000000000"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
            >
              <Phone size={18} />
              Call Now
            </a>
          </motion.div>
        </div>

        {/* Right — Stats Cards */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { icon: Shield, label: "Years of Trust", value: "25+", color: "from-blue-500 to-blue-600" },
            { icon: Award, label: "Expert Doctors", value: "150+", color: "from-teal-500 to-teal-600" },
            { icon: Clock, label: "Patients Treated", value: "50K+", color: "from-cyan-500 to-cyan-600" },
            { icon: Phone, label: "Satisfaction Rate", value: "98%", color: "from-indigo-500 to-indigo-600" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
                <stat.icon size={22} className="text-white" />
              </div>
              <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo("about")}
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={20} className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
