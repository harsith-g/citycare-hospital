import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = ["Home", "About", "Departments", "Doctors", "Services", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-teal-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-display font-bold text-lg">C</span>
          </div>
          <div>
            <div className={`font-display font-bold text-lg leading-tight ${scrolled ? "text-primary-800" : "text-white"}`}>
              CityCare
            </div>
            <div className={`text-xs font-body leading-tight ${scrolled ? "text-gray-500" : "text-white/70"}`}>
              Multispeciality Hospital
            </div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`font-body font-medium text-sm hover:text-teal-400 transition-colors duration-200 ${
                scrolled ? "text-gray-700 hover:text-primary-600" : "text-white/90 hover:text-white"
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+918000000000"
            className="hidden sm:flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm px-4 py-2 rounded-full transition-all duration-300 shadow-lg hover:shadow-teal-200"
          >
            <Phone size={14} />
            Emergency
          </a>
          <button
            onClick={() => scrollTo("appointments")}
            className={`hidden sm:block font-semibold text-sm px-5 py-2 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-primary-600 hover:bg-primary-700 text-white shadow-md"
                : "bg-white/20 hover:bg-white/30 text-white border border-white/30"
            }`}
          >
            Book Now
          </button>
          <button
            className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-gray-700" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                >
                  {link}
                </button>
              ))}
              <a
                href="tel:+918000000000"
                className="flex items-center gap-2 mt-2 bg-teal-500 text-white font-semibold px-4 py-3 rounded-xl"
              >
                <Phone size={16} />
                Call Emergency: +91-8000000000
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
