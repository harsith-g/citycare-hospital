import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all duration-200 text-sm";

  return (
    <section id="contact" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Get In Touch
          </span>
          <h2 className="section-title text-gray-900 mb-4">
            Contact <span className="gradient-text">CityCare Hospital</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We're here whenever you need us. Reach out for appointments, queries, or emergency assistance.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              { icon: MapPin, label: "Address", value: "12 Health Avenue, Medical District\nMumbai - 400001, Maharashtra", color: "bg-blue-50 text-blue-600" },
              { icon: Phone, label: "Phone", value: "+91-8000000000\n+91-8000000001 (Fax)", color: "bg-green-50 text-green-600", href: "tel:+918000000000" },
              { icon: Mail, label: "Email", value: "info@citycarehospital.in\nappt@citycarehospital.in", color: "bg-purple-50 text-purple-600" },
              { icon: Clock, label: "OPD Hours", value: "Mon–Sat: 8:00 AM – 8:00 PM\nSunday: Emergency Only", color: "bg-orange-50 text-orange-600" },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm border border-gray-100">
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="font-bold text-gray-900 mb-1">{item.label}</div>
                  <div className="text-gray-500 text-sm whitespace-pre-line">{item.value}</div>
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-52 border border-gray-100">
              <iframe
                title="CityCare Hospital Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
          >
            <h3 className="font-display font-bold text-2xl text-gray-900 mb-6">Send Us a Message</h3>
            {sent ? (
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center py-12">
                <CheckCircle size={56} className="text-teal-500 mx-auto mb-4" />
                <h4 className="font-bold text-xl text-gray-900 mb-2">Message Sent!</h4>
                <p className="text-gray-500">We'll respond within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input name="name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} type="tel" placeholder="+91 XXXXXXXXXX" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input name="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required type="email" placeholder="your@email.com" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} placeholder="How can we help you?" className={`${inputClass} resize-none`} />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-teal-600 hover:from-primary-500 hover:to-teal-500 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:-translate-y-0.5 text-lg"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
