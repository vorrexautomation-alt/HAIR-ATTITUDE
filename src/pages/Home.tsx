import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ArrowRight, Scissors, Sparkles, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { reviews } from "../data/reviews";
import { services } from "../data/services";
import { galleryItems } from "../data/gallery";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Home() {
  const [currentReview, setCurrentReview] = useState(0);
  const visibleReviews = reviews.slice(0, 4);

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % visibleReviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + visibleReviews.length) % visibleReviews.length);

  return (
    <div className="bg-cream">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800"
            alt="Luxury salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-charcoal/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            {/* Rating Badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="flex items-center gap-1 bg-rose-gold/20 border border-rose-gold/30 rounded-full px-4 py-2 backdrop-blur-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                ))}
                <span className="text-ivory font-semibold text-sm ml-1">5.0</span>
              </div>
              <span className="text-ivory/70 text-sm">2,508 Google Reviews</span>
            </motion.div>

            {/* Salon Name */}
            <motion.div variants={fadeUp}>
              <p className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
                Kuala Lumpur's Premier Hair Salon
              </p>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-ivory leading-[1.1] mb-2">
                Hair Attitude
              </h1>
              <div className="flex items-center gap-4 mb-8">
                <div className="divider-rose-gold" />
                <span className="font-serif text-ivory/80 text-2xl md:text-3xl italic">Group</span>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p variants={fadeUp} className="text-ivory/80 text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-light">
              Where precision meets artistry. Experience the difference that 2,508 five-star reviews already know.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start gap-4">
              <Link
                to="/contact"
                className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide text-base shadow-lg flex items-center gap-2"
              >
                Book Your Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="btn-luxury border-2 border-ivory/30 hover:border-rose-gold text-ivory px-8 py-4 rounded-full font-medium tracking-wide text-base backdrop-blur-sm flex items-center gap-2 transition-all duration-500"
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-ivory/30 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-rose-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== BRAND INTRO SECTION ===== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="py-20 md:py-28 bg-cream"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text Side */}
            <motion.div variants={fadeUp}>
              <p className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
                Our Philosophy
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
                Crafted with Care,<br />
                <span className="text-rose-gold italic">Styled with Soul</span>
              </h2>
              <div className="divider-rose-gold mb-8" />
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
                At Hair Attitude Group, we believe that great hair isn't just about technique — it's about understanding. 
                Every consultation begins with a conversation. We listen to your vision, study your hair's unique character, 
                and craft a plan that honors both. The result? Transformations that feel authentic, effortless, and entirely yours.
              </p>
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-8">
                Our clients return not just for the results, but for the experience — an atmosphere that's immaculate yet 
                comfortable, professional yet genuinely warm. This is what a five-star salon truly feels like.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-rose-gold hover:text-rose-gold-dark font-medium transition-colors duration-300 group"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>

            {/* Image Side */}
            <motion.div variants={fadeUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/15">
                <img
                  src="https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
                  alt="Salon interior with leather chairs and round mirrors"
                  className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 bg-charcoal rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                  ))}
                </div>
                <p className="text-ivory font-serif text-2xl font-bold">5.0 Rating</p>
                <p className="text-ivory/60 text-sm">2,508 Google Reviews</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              What We Do
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
              Signature Services
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-rose-gold mx-auto mb-4" />
            <motion.p variants={fadeUp} className="text-ivory/60 text-lg max-w-xl mx-auto">
              From silk-smooth rebonding to vibrant, lasting colour — every service is designed to exceed expectations.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.id} variants={fadeUp}>
                <Link
                  to="/services"
                  className="group block bg-charcoal-light rounded-xl overflow-hidden border border-charcoal-lighter hover:border-rose-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-rose-gold/10"
                >
                  {/* Service Image */}
                  <div className="img-hover-zoom h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Service Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {service.id === "rebonding" && <Sparkles className="w-4 h-4 text-rose-gold" />}
                      {service.id === "straightening" && <Heart className="w-4 h-4 text-rose-gold" />}
                      {service.id === "coloring" && <Star className="w-4 h-4 text-rose-gold" />}
                      {service.id === "cuts" && <Scissors className="w-4 h-4 text-rose-gold" />}
                      <span className="text-rose-gold-light text-xs tracking-wider uppercase font-medium">
                        {service.subtitle}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-ivory mb-3 group-hover:text-rose-gold-light transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-ivory/50 text-sm leading-relaxed mb-4 line-clamp-3">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-rose-gold font-semibold text-lg">{service.startingPrice}</span>
                      <ArrowRight className="w-4 h-4 text-ivory/40 group-hover:text-rose-gold group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIAL CAROUSEL ===== */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              What Clients Say
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
              Voices of Trust
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-rose-gold mx-auto" />
          </motion.div>

          {/* Review Carousel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative max-w-4xl mx-auto"
          >
            <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-lg border border-ivory-dark">
              <div className="flex items-center gap-2 mb-6">
                {Array.from({ length: visibleReviews[currentReview].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-rose-gold text-rose-gold" />
                ))}
              </div>
              <p className="text-charcoal/80 text-lg md:text-xl leading-relaxed font-serif italic mb-6">
                "{visibleReviews[currentReview].text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-charcoal">{visibleReviews[currentReview].author}</p>
                  <p className="text-charcoal/50 text-sm">{visibleReviews[currentReview].service} · {visibleReviews[currentReview].date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevReview}
                    className="w-10 h-10 rounded-full border border-charcoal-lighter flex items-center justify-center text-charcoal/50 hover:text-rose-gold hover:border-rose-gold transition-all duration-300"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="w-10 h-10 rounded-full border border-charcoal-lighter flex items-center justify-center text-charcoal/50 hover:text-rose-gold hover:border-rose-gold transition-all duration-300"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Review indicators */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {visibleReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentReview(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentReview ? "bg-rose-gold w-6" : "bg-charcoal-lighter"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-10"
          >
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-rose-gold hover:text-rose-gold-dark font-medium transition-colors duration-300 group"
            >
              Read All 2,508 Reviews
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== GALLERY STRIP ===== */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-10"
          >
            <motion.p variants={fadeUp} className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Inside the Salon
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-2">
              A Glimpse of Hair Attitude
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {galleryItems.slice(0, 6).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="img-hover-zoom rounded-lg overflow-hidden aspect-square group"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
                />
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-8"
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-rose-gold hover:text-rose-gold-dark font-medium transition-colors duration-300 group"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon atmosphere"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center"
        >
          <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
            Ready for Transformation?
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
            Your Best Hair<br />
            Starts Here
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ivory/60 text-lg mb-10 max-w-lg mx-auto">
            Join 2,508 satisfied clients who've discovered the Hair Attitude difference. Book your appointment today.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide text-base shadow-lg flex items-center gap-2"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+60162350968"
              className="btn-luxury border-2 border-ivory/30 hover:border-rose-gold text-ivory px-8 py-4 rounded-full font-medium tracking-wide text-base flex items-center gap-2 transition-all duration-500"
            >
              Call +60 16-235 0968
            </a>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
