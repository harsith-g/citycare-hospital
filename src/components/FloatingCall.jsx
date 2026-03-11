import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Phone, X } from "lucide-react";

export default function FloatingCall() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed left-6 bottom-6 z-50 flex flex-col items-center gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-xl whitespace-nowrap"
          >
            📞 Call Emergency: +91-8000000000
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main call button */}
      <motion.a
        href="tel:+918000000000"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transition-colors duration-300"
        aria-label="Call Emergency"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
        <span className="absolute inset-0 scale-125 rounded-full bg-green-500 animate-ping opacity-20" style={{ animationDelay: "0.5s" }} />
        <Phone size={26} className="text-white relative z-10" />
      </motion.a>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg"
      >
        24/7
      </motion.div>
    </div>
  );
}
