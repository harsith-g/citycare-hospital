import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, X, CheckCircle, AlertCircle, Heart } from "lucide-react";

const DeptIcons = {
  Cardiology: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  Neurology: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <circle cx="12" cy="6" r="3"/>
      <path d="M12 9v3"/>
      <path d="M8.5 14.5c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5"/>
      <path d="M5 20c0-3 3-5 7-5s7 2 7 5"/>
      <path d="M4 9c1-1.5 2.5-2 4-1.5"/>
      <path d="M20 9c-1-1.5-2.5-2-4-1.5"/>
    </svg>
  ),
  Orthopedics: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <path d="M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4"/>
      <path d="M6 12h12"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  Pediatrics: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <circle cx="12" cy="7" r="4"/>
      <path d="M5.5 21c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6"/>
      <path d="M9 7c0-1 .5-2 1.5-2.5"/>
    </svg>
  ),
  Dermatology: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <path d="M12 22c5-3 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 3 9 8 12z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>
  ),
  "General Medicine": () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <line x1="12" y1="8" x2="12" y2="16"/>
      <line x1="8" y1="12" x2="16" y2="12"/>
    </svg>
  ),
  Radiology: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>
    </svg>
  ),
  Emergency: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
      <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>
    </svg>
  ),
};

const departments = [
  {
    name: "Cardiology",
    desc: "Comprehensive heart care with advanced cardiac imaging and interventional procedures.",
    color: "from-red-50 to-pink-50",
    accent: "bg-red-100 text-red-600",
    awareness: {
      title: "Heart Health Awareness",
      subtitle: "Protecting your most vital organ",
      warning: "Heart disease is the #1 cause of death globally. Early detection saves lives.",
      symptoms: ["Chest pain or tightness", "Shortness of breath", "Irregular heartbeat (palpitations)", "Fatigue and dizziness", "Pain radiating to arm or jaw"],
      prevention: ["Exercise 30 minutes daily", "Maintain a healthy weight", "Quit smoking completely", "Limit salt and saturated fats", "Monitor blood pressure regularly"],
      fact: "80% of heart attacks are preventable with the right lifestyle changes.",
      color: "red",
    }
  },
  {
    name: "Neurology",
    desc: "Expert diagnosis and treatment of brain, spine, and nervous system disorders.",
    color: "from-purple-50 to-indigo-50",
    accent: "bg-purple-100 text-purple-600",
    awareness: {
      title: "Brain & Nervous System Awareness",
      subtitle: "Your brain controls everything — protect it",
      warning: "Stroke is a medical emergency. Every minute of delay destroys 1.9 million neurons.",
      symptoms: ["Sudden severe headache", "Vision or speech difficulty", "Memory loss or confusion", "Numbness or weakness in limbs", "Loss of balance or coordination"],
      prevention: ["Control blood pressure daily", "Avoid excess alcohol", "Sleep 7 to 8 hours nightly", "Manage stress effectively", "Stay mentally and physically active"],
      fact: "Act FAST on stroke — Face drooping, Arm weakness, Speech difficulty, Time to call emergency.",
      color: "purple",
    }
  },
  {
    name: "Orthopedics",
    desc: "Advanced bone, joint, and muscle care with minimally invasive surgical techniques.",
    color: "from-blue-50 to-cyan-50",
    accent: "bg-blue-100 text-blue-600",
    awareness: {
      title: "Bone & Joint Health Awareness",
      subtitle: "Keep your body strong and mobile",
      warning: "Osteoporosis silently weakens bones — 1 in 3 women over 50 will experience a fracture.",
      symptoms: ["Persistent joint pain or stiffness", "Morning stiffness lasting over 30 mins", "Swollen or tender joints", "Reduced range of motion", "Back pain or posture changes"],
      prevention: ["Take calcium and Vitamin D daily", "Do weight-bearing exercises", "Avoid prolonged sitting", "Maintain a healthy body weight", "Get bone density tests after age 40"],
      fact: "Regular exercise can increase bone density by up to 3% per year in adults.",
      color: "blue",
    }
  },
  {
    name: "Pediatrics",
    desc: "Compassionate child healthcare from newborns to adolescents with specialist support.",
    color: "from-yellow-50 to-orange-50",
    accent: "bg-yellow-100 text-yellow-600",
    awareness: {
      title: "Child Health Awareness",
      subtitle: "Healthy children build a brighter future",
      warning: "Malnutrition and vaccine-preventable diseases remain leading causes of child mortality.",
      symptoms: ["High fever above 102°F", "Persistent vomiting or diarrhea", "Difficulty breathing", "Unusual lethargy or irritability", "Rashes or sudden skin changes"],
      prevention: ["Follow the vaccination schedule", "Breastfeed for the first 6 months", "Schedule regular growth check-ups", "Ensure balanced nutrition daily", "Provide adequate sleep and outdoor play"],
      fact: "Vaccines prevent 2 to 3 million child deaths every year worldwide.",
      color: "yellow",
    }
  },
  {
    name: "Dermatology",
    desc: "Skin, hair, and nail treatments using latest diagnostic and therapeutic technologies.",
    color: "from-green-50 to-teal-50",
    accent: "bg-green-100 text-green-600",
    awareness: {
      title: "Skin Health Awareness",
      subtitle: "Your skin is your body's first line of defense",
      warning: "Skin cancer is the most common cancer — and also one of the most preventable.",
      symptoms: ["New or changing moles", "Non-healing wounds or sores", "Persistent redness or rashes", "Sudden hair loss in patches", "Nail discoloration or brittleness"],
      prevention: ["Apply SPF 30+ sunscreen daily", "Avoid tanning beds completely", "Keep skin well hydrated", "Annual full-body skin examination", "Wear protective clothing outdoors"],
      fact: "One blistering sunburn in childhood doubles the risk of melanoma later in life.",
      color: "green",
    }
  },
  {
    name: "General Medicine",
    desc: "Primary healthcare for adults managing chronic and acute medical conditions.",
    color: "from-teal-50 to-cyan-50",
    accent: "bg-teal-100 text-teal-600",
    awareness: {
      title: "Preventive Health Awareness",
      subtitle: "Prevention is always better than cure",
      warning: "Most chronic diseases are preventable — yet 6 in 10 adults live with at least one chronic condition.",
      symptoms: ["Unexplained weight changes", "Persistent and unusual fatigue", "Frequent infections", "Changes in appetite or thirst", "Unexplained pain lasting several weeks"],
      prevention: ["Schedule an annual health check-up", "Monitor blood sugar and cholesterol", "Stay up to date on vaccinations", "Limit alcohol consumption", "Avoid all forms of tobacco"],
      fact: "Regular health screenings can detect diseases up to 10 years before symptoms appear.",
      color: "teal",
    }
  },
  {
    name: "Radiology",
    desc: "High-definition MRI, CT, PET scans and digital X-rays for precise diagnosis.",
    color: "from-gray-50 to-slate-50",
    accent: "bg-gray-100 text-gray-600",
    awareness: {
      title: "Diagnostic Imaging Awareness",
      subtitle: "Advanced imaging — seeing what cannot be seen",
      warning: "Delayed diagnosis is a leading cause of treatment failure. Imaging detects what exams alone cannot.",
      symptoms: ["Unexplained internal pain", "Lumps or abnormal growths", "Suspected fractures or injuries", "Neurological symptoms", "Unexplained organ dysfunction"],
      prevention: ["Discuss radiation exposure with your doctor", "Always inform your doctor if pregnant", "MRI is safe with no metal implants", "Keep personal records of past imaging", "Undergo recommended cancer screening scans"],
      fact: "Modern MRI technology can detect tumors as small as 2mm — often years before any symptoms develop.",
      color: "gray",
    }
  },
  {
    name: "Emergency",
    desc: "Round-the-clock emergency care with trauma specialists and life-support systems.",
    color: "from-red-50 to-rose-50",
    accent: "bg-red-100 text-red-700",
    awareness: {
      title: "Emergency Preparedness Awareness",
      subtitle: "In emergencies, every second counts",
      warning: "Delayed emergency response is a major cause of preventable deaths — know the signs and act immediately.",
      symptoms: ["Chest pain or suspected cardiac arrest", "Stroke symptoms — use the FAST method", "Severe difficulty breathing", "Major trauma or uncontrolled bleeding", "Sudden loss of consciousness"],
      prevention: ["Save the emergency number in your phone", "Learn basic first aid and CPR", "Know the location of your nearest hospital", "Maintain a well-stocked home first aid kit", "Never drive yourself during a medical emergency"],
      fact: "CPR performed within 3 minutes of cardiac arrest increases survival rate by 75%.",
      color: "red",
    }
  },
];

const colorMap = {
  red: { bg: "bg-red-50", border: "border-red-100", badge: "bg-red-100 text-red-700", icon: "text-red-500", btn: "bg-red-600 hover:bg-red-700" },
  purple: { bg: "bg-purple-50", border: "border-purple-100", badge: "bg-purple-100 text-purple-700", icon: "text-purple-500", btn: "bg-purple-600 hover:bg-purple-700" },
  blue: { bg: "bg-blue-50", border: "border-blue-100", badge: "bg-blue-100 text-blue-700", icon: "text-blue-500", btn: "bg-blue-600 hover:bg-blue-700" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-100", badge: "bg-yellow-100 text-yellow-700", icon: "text-yellow-600", btn: "bg-yellow-600 hover:bg-yellow-700" },
  green: { bg: "bg-green-50", border: "border-green-100", badge: "bg-green-100 text-green-700", icon: "text-green-500", btn: "bg-green-600 hover:bg-green-700" },
  teal: { bg: "bg-teal-50", border: "border-teal-100", badge: "bg-teal-100 text-teal-700", icon: "text-teal-500", btn: "bg-teal-600 hover:bg-teal-700" },
  gray: { bg: "bg-gray-50", border: "border-gray-100", badge: "bg-gray-100 text-gray-700", icon: "text-gray-500", btn: "bg-gray-700 hover:bg-gray-800" },
};

function AwarenessModal({ dept, onClose }) {
  const a = dept.awareness;
  const c = colorMap[a.color] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`${c.bg} border-b ${c.border} rounded-t-3xl p-6`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${c.badge} mb-3`}>
                {dept.name} Department
              </span>
              <h3 className="font-display font-bold text-2xl text-gray-900 leading-tight">{a.title}</h3>
              <p className="text-gray-500 mt-1 text-sm">{a.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all flex-shrink-0 hover:scale-110"
            >
              <X size={16} className="text-gray-600" />
            </button>
          </div>
          <div className="mt-4 flex items-start gap-3 bg-white/80 rounded-2xl p-4">
            <AlertCircle size={16} className={`${c.icon} flex-shrink-0 mt-0.5`} />
            <p className="text-gray-700 text-sm font-medium leading-relaxed">{a.warning}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 grid sm:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
              <AlertCircle size={14} className="text-orange-500" />
              Warning Signs
            </h4>
            <ul className="space-y-2.5">
              {a.symptoms.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-gray-600 bg-orange-50 rounded-xl px-3 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
              <CheckCircle size={14} className="text-green-500" />
              Prevention Tips
            </h4>
            <ul className="space-y-2.5">
              {a.prevention.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-gray-600 bg-green-50 rounded-xl px-3 py-2">
                  <CheckCircle size={13} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Fact + Actions */}
        <div className="px-6 pb-6">
          <div className={`${c.bg} rounded-2xl p-4 mb-5 flex items-start gap-3 border ${c.border}`}>
            <Heart size={15} className={`${c.icon} flex-shrink-0 mt-0.5`} />
            <p className="text-sm text-gray-700 font-medium leading-relaxed italic">{a.fact}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => { onClose(); document.getElementById("appointments")?.scrollIntoView({ behavior: "smooth" }); }}
              className={`flex-1 ${c.btn} text-white font-bold py-3.5 rounded-xl transition-all duration-300 text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5`}
            >
              Book a Consultation
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl transition-all duration-300 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Departments() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedDept, setSelectedDept] = useState(null);

  return (
    <section id="departments" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
            Click any department to access expert health awareness — symptoms to watch, prevention tips, and when to seek care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, i) => {
            const Icon = DeptIcons[dept.name];
            return (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => setSelectedDept(dept)}
                className={`dept-card bg-gradient-to-br ${dept.color} group cursor-pointer`}
              >
                <div className={`w-14 h-14 rounded-2xl ${dept.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {Icon && <Icon />}
                </div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-2">{dept.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{dept.desc}</p>
                <div className="flex items-center gap-1 text-primary-600 font-semibold text-sm group-hover:gap-2 transition-all duration-300">
                  View Awareness Guide <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedDept && (
          <AwarenessModal dept={selectedDept} onClose={() => setSelectedDept(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
