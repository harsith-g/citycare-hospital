import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

const quickLinks = ["Home", "About", "Departments", "Doctors", "Services", "Contact"];
const depts = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "Radiology"];
const services = ["24/7 Emergency", "ICU Care", "Diagnostic Lab", "Pharmacy", "Ambulance", "Surgery"];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "linear-gradient(135deg, #0a1f4e 0%, #0b4d4a 100%)" }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-teal-400 flex items-center justify-center shadow-lg">
                <span className="text-white font-display font-bold text-2xl">C</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-xl">CityCare</div>
                <div className="text-white/50 text-xs">Multispeciality Hospital</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Advanced Care For A Healthier Tomorrow. 25+ years of trusted healthcare excellence with 150+ expert doctors.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, color: "hover:bg-blue-600" },
                { icon: Twitter, color: "hover:bg-sky-500" },
                { icon: Instagram, color: "hover:bg-pink-600" },
                { icon: Youtube, color: "hover:bg-red-600" },
                { icon: Linkedin, color: "hover:bg-blue-700" },
              ].map(({ icon: Icon, color }, i) => (
                <a
                  key={i}
                  href="#"
                  className={`w-9 h-9 bg-white/10 ${color} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110`}
                >
                  <Icon size={15} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-white/60 hover:text-teal-400 text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    → {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-5">Departments</h4>
            <ul className="space-y-2.5">
              {depts.map((d) => (
                <li key={d}>
                  <a href="#" className="text-white/60 hover:text-teal-400 text-sm transition-colors duration-200">
                    → {d}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-5">Services</h4>
            <ul className="space-y-2 mb-6">
              {services.map((s) => (
                <li key={s}>
                  <a href="#" className="text-white/60 hover:text-teal-400 text-sm transition-colors">
                    → {s}
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <a href="tel:+918000000000" className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors">
                <Phone size={14} className="text-teal-400" />
                +91-8000000000
              </a>
              <a href="mailto:info@citycarehospital.in" className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors">
                <Mail size={14} className="text-teal-400" />
                info@citycarehospital.in
              </a>
              <div className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin size={14} className="text-teal-400 mt-0.5" />
                12 Health Avenue, Mumbai
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-white/70 text-sm">24/7 Emergency:</span>
            <a href="tel:+918000000000" className="text-red-400 font-bold hover:text-red-300 text-sm">
              +91-8000000000
            </a>
          </div>
          <div className="text-white/40 text-xs">
            © 2025 CityCare Multispeciality Hospital. All rights reserved.
          </div>
          <div className="text-teal-400 font-semibold text-sm">
            Created by Harsith
          </div>
        </div>
      </div>
    </footer>
  );
}
