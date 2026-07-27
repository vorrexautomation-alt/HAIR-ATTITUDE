import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Scissors } from "lucide-react";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/gallery", label: "Gallery" },
  { path: "/reviews", label: "Reviews" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md shadow-lg shadow-charcoal/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className={`p-1.5 rounded-full border transition-all duration-500 ${
                scrolled ? "border-rose-gold bg-rose-gold/10" : "border-ivory/30 bg-transparent"
              }`}>
                <Scissors className={`w-5 h-5 transition-colors duration-500 ${
                  scrolled ? "text-rose-gold" : "text-ivory"
                }`} />
              </div>
              <div className="flex flex-col">
                <span className={`font-serif text-lg md:text-xl font-semibold tracking-wide transition-colors duration-500 ${
                  scrolled ? "text-ivory" : "text-ivory"
                }`}>
                  Hair Attitude
                </span>
                <span className={`text-[10px] md:text-xs tracking-[0.25em] uppercase transition-colors duration-500 ${
                  scrolled ? "text-rose-gold-light" : "text-rose-gold-light/80"
                }`}>
                  Group
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 lg:px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                    location.pathname === link.path
                      ? scrolled ? "text-rose-gold" : "text-rose-gold-light"
                      : scrolled ? "text-ivory/80 hover:text-ivory" : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-rose-gold rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Booking CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+60162350968"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${
                  scrolled ? "text-ivory/70 hover:text-rose-gold" : "text-ivory/70 hover:text-rose-gold-light"
                }`}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden lg:inline">+60 16-235 0968</span>
              </a>
              <Link
                to="/contact"
                className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md"
              >
                Book Appointment
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
                scrolled ? "text-ivory hover:bg-charcoal-light" : "text-ivory hover:bg-charcoal/30"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal/95 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center min-h-screen gap-6 px-6"
            >
              <div className="flex items-center gap-2 mb-8">
                <div className="p-1.5 rounded-full border border-rose-gold bg-rose-gold/10">
                  <Scissors className="w-5 h-5 text-rose-gold" />
                </div>
                <span className="font-serif text-2xl font-semibold text-ivory tracking-wide">
                  Hair Attitude Group
                </span>
              </div>

              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`text-2xl font-serif font-medium tracking-wider transition-colors duration-300 ${
                      location.pathname === link.path
                        ? "text-rose-gold"
                        : "text-ivory/70 hover:text-ivory"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="mt-8 flex flex-col items-center gap-4"
              >
                <a
                  href="tel:+60162350968"
                  className="flex items-center gap-2 text-ivory/70 hover:text-rose-gold transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-lg">+60 16-235 0968</span>
                </a>
                <Link
                  to="/contact"
                  className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-3 rounded-full font-semibold tracking-wide shadow-md"
                >
                  Book Appointment
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
