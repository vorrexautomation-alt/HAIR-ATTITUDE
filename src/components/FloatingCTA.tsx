import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
    >
      <div className="bg-charcoal/95 backdrop-blur-md border-t border-charcoal-lighter px-4 py-3">
        <div className="flex items-center gap-3">
          <a
            href="tel:+60162350968"
            className="flex-1 flex items-center justify-center gap-2 bg-charcoal-light border border-charcoal-lighter text-ivory py-3 rounded-xl font-medium text-sm transition-all duration-300 hover:border-rose-gold/30"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <Link
            to="/contact"
            className="flex-1 flex items-center justify-center gap-2 bg-rose-gold text-ivory py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-rose-gold-dark"
          >
            <Calendar className="w-4 h-4" />
            Book Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
