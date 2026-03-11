import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Calendar, CheckCircle } from "lucide-react";

const departments = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "General Medicine", "Radiology", "Emergency"];
const doctorsByDept = {
  Cardiology: ["Dr. Rajesh Sharma"],
  Neurology: ["Dr. Priya Nair"],
  Orthopedics: ["Dr. Arun Mehta"],
  Pediatrics: ["Dr. Sunita Patel"],
  "General Medicine": ["Dr. Vikram Reddy"],
  Dermatology: ["Dr. Meera Krishnan"],
  Radiology: ["Dr. Ramesh Iyer"],
  Emergency: ["On-duty Emergency Physician"],
};

export default function Appointment() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", phone: "", email: "", dept: "", doctor: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "dept") updated.doctor = "";
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", phone: "", email: "", dept: "", doctor: "", date: "", message: "" });
  };

  const inputClass = "w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-200 text-sm";

  return (
    <section id="appointments" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
              Book Appointment
            </span>
            <h2 className="section-title text-gray-900 mb-4">
              Schedule Your <span className="gradient-text">Visit Today</span>
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Getting expert medical care is now easier than ever. Book your appointment online and our coordinators will confirm your slot within 30 minutes.
            </p>

            <div className="space-y-5">
              {[
                { icon: "📅", title: "Flexible Scheduling", desc: "Choose your preferred date and time" },
                { icon: "⚡", title: "Quick Confirmation", desc: "Receive SMS & email confirmation instantly" },
                { icon: "🏥", title: "All Departments", desc: "Book with any of our 8 specialties" },
                { icon: "💬", title: "Reminder Alerts", desc: "We'll remind you 24 hours before your visit" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{item.title}</div>
                    <div className="text-gray-500 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-16"
              >
                <CheckCircle size={64} className="text-teal-500 mx-auto mb-4" />
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">Appointment Requested!</h3>
                <p className="text-gray-500">We'll confirm your appointment via SMS & email within 30 minutes.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-6">Patient Information</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} required type="tel" placeholder="+91 XXXXXXXXXX" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="your@email.com" className={inputClass} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Department *</label>
                    <select name="dept" value={form.dept} onChange={handleChange} required className={inputClass}>
                      <option value="">Select Department</option>
                      {departments.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Preferred Doctor</label>
                    <select name="doctor" value={form.doctor} onChange={handleChange} className={inputClass}>
                      <option value="">Select Doctor</option>
                      {(doctorsByDept[form.dept] || []).map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Appointment Date *</label>
                  <input name="date" value={form.date} onChange={handleChange} required type="date" min={new Date().toISOString().split("T")[0]} className={inputClass} />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message / Symptoms</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Briefly describe your symptoms or reason for visit..." className={`${inputClass} resize-none`} />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-teal-600 hover:from-primary-500 hover:to-teal-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-primary-200 hover:-translate-y-0.5 text-lg"
                >
                  <Calendar size={20} />
                  Confirm Appointment
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
