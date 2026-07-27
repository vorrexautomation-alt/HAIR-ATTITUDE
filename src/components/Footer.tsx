import { Link } from "react-router-dom";
import { Scissors, Phone, MapPin, Clock, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

const hoursData = [
  { day: "Monday", hours: "10:00 AM – 8:30 PM" },
  { day: "Tuesday", hours: "10:00 AM – 8:30 PM" },
  { day: "Wednesday", hours: "10:00 AM – 8:30 PM" },
  { day: "Thursday", hours: "10:00 AM – 8:30 PM" },
  { day: "Friday", hours: "10:00 AM – 8:30 PM" },
  { day: "Saturday", hours: "10:00 AM – 8:30 PM" },
  { day: "Sunday", hours: "10:00 AM – 8:30 PM" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-charcoal text-ivory/90">
      {/* Newsletter Bar */}
      <div className="border-b border-charcoal-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold mb-1">Stay in the Loop</h3>
              <p className="text-ivory/60 text-sm">Exclusive offers, style tips, and salon updates — delivered with care.</p>
            </div>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:flex-initial">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ivory/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="w-full md:w-64 pl-10 pr-4 py-3 bg-charcoal-light border border-charcoal-lighter rounded-full text-ivory placeholder:text-ivory/40 text-sm focus:border-rose-gold focus:ring-0 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-6 py-3 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <p className="text-rose-gold font-medium text-sm">✓ Welcome to our inner circle.</p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="p-1.5 rounded-full border border-rose-gold bg-rose-gold/10">
                <Scissors className="w-5 h-5 text-rose-gold" />
              </div>
              <div>
                <span className="font-serif text-xl font-semibold tracking-wide text-ivory">Hair Attitude</span>
                <span className="block text-xs tracking-[0.25em] uppercase text-rose-gold-light">Group</span>
              </div>
            </Link>
            <p className="text-ivory/60 text-sm leading-relaxed mb-6">
              Kuala Lumpur's premier hair salon — where artistry meets precision. Five-star rated, 2,508 reviews strong.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-charcoal-lighter flex items-center justify-center text-ivory/60 hover:text-rose-gold hover:border-rose-gold/50 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-4.009 1.748-5.826 5.397-5.826 1.247 0 2.138.093 2.715.217v3.094h-1.856c-1.418 0-1.953.726-1.953 2.175v1.913h3.729l-.507 3.47h-3.222v8.494C19.696 22.979 24 18.044 24 12.073z"/></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-charcoal-lighter flex items-center justify-center text-ivory/60 hover:text-rose-gold hover:border-rose-gold/50 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-ivory">Explore</h4>
            <div className="space-y-3">
              {[
                { path: "/about", label: "Our Story" },
                { path: "/services", label: "Services" },
                { path: "/gallery", label: "Gallery" },
                { path: "/reviews", label: "Reviews" },
                { path: "/contact", label: "Book Appointment" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-2 text-ivory/60 hover:text-rose-gold text-sm transition-colors duration-300 group"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-ivory">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="tel:+60162350968"
                className="flex items-start gap-3 text-ivory/60 hover:text-rose-gold text-sm transition-colors duration-300 group"
              >
                <Phone className="w-4 h-4 mt-0.5 text-rose-gold-light group-hover:text-rose-gold" />
                <span>+60 16-235 0968</span>
              </a>
              <a
                href="https://maps.google.com/?q=Pudu+Plaza+Ground+Floor+Jalan+Landak+55100+Kuala+Lumpur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-ivory/60 hover:text-rose-gold text-sm transition-colors duration-300 group"
              >
                <MapPin className="w-4 h-4 mt-0.5 text-rose-gold-light group-hover:text-rose-gold shrink-0" />
                <span>Pudu Plaza, U-D9, Ground Floor,<br />Jalan Landak, 55100 KL</span>
              </a>
              <div className="flex items-start gap-3 text-ivory/60 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-rose-gold-light shrink-0" />
                <span>Open Daily · Closes 8:30 PM</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-ivory">Hours</h4>
            <div className="space-y-2.5">
              {hoursData.map((item) => (
                <div key={item.day} className="flex items-center justify-between text-sm">
                  <span className="text-ivory/60">{item.day}</span>
                  <span className="text-ivory/80 font-medium">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-ivory/40 text-sm">
              © {new Date().getFullYear()} Hair Attitude Group. All rights reserved.
            </p>
            <p className="text-ivory/40 text-sm">
              Kuala Lumpur, Malaysia · 5.0★ · 2,508 Google Reviews
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
