import { motion } from "framer-motion";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { reviews } from "../data/reviews";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Reviews() {
  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7755215/pexels-photo-7755215.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Happy salon client"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Testimonials
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold text-ivory leading-tight">
              Client Reviews
            </motion.h1>
            <motion.div variants={fadeUp} className="divider-rose-gold mt-6" />
            <motion.div variants={fadeUp} className="flex items-center gap-3 mt-8">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-rose-gold text-rose-gold" />
                ))}
              </div>
              <span className="text-ivory font-semibold">5.0</span>
              <span className="text-ivory/70 text-sm">from 2,508 Google Reviews</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-6 bg-ivory border-b border-ivory-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 md:gap-12 text-center">
            <div>
              <p className="font-serif text-2xl font-bold text-charcoal">5.0</p>
              <p className="text-charcoal/50 text-xs">Average Rating</p>
            </div>
            <div className="w-px h-10 bg-ivory-dark" />
            <div>
              <p className="font-serif text-2xl font-bold text-charcoal">2,508</p>
              <p className="text-charcoal/50 text-xs">Total Reviews</p>
            </div>
            <div className="w-px h-10 bg-ivory-dark" />
            <div>
              <p className="font-serif text-2xl font-bold text-charcoal">100%</p>
              <p className="text-charcoal/50 text-xs">5-Star Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Review Wall */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              What Our Clients Say
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight">
              Voices of Trust
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                variants={fadeUp}
                className="bg-ivory rounded-xl p-8 border border-ivory-dark hover:border-rose-gold/20 hover:shadow-lg transition-all duration-500 group relative"
              >
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-rose-gold/20 absolute top-6 right-6" />

                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-rose-gold text-rose-gold" />
                  ))}
                </div>

                {/* Highlight */}
                <p className="text-rose-gold font-medium text-sm mb-4 italic">
                  "{review.highlight}"
                </p>

                {/* Full Review */}
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  {review.text}
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-4 border-t border-ivory-dark">
                  <div>
                    <p className="font-semibold text-charcoal text-sm group-hover:text-rose-gold transition-colors">
                      {review.author}
                    </p>
                    <p className="text-charcoal/50 text-xs">{review.service}</p>
                  </div>
                  <p className="text-charcoal/40 text-xs">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-16 md:py-20 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-1 mb-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-rose-gold text-rose-gold" />
              ))}
            </motion.div>
            <motion.p variants={fadeUp} className="font-serif text-2xl md:text-3xl text-ivory/90 leading-relaxed italic mb-8">
              "Remarkable consistency — exceeds expectations every visit. This is what a 5-star rating truly means."
            </motion.p>
            <motion.p variants={fadeUp} className="text-rose-gold-light font-medium">
              — Catherine M. · Various Services · Regular Client
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Join Our Community
            </motion.p>
            <motion.h3 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Become the Next 5-Star Story
            </motion.h3>
            <motion.p variants={fadeUp} className="text-charcoal/60 text-lg mb-8">
              Every review in our wall represents a genuine experience. We'd love to add yours.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/contact"
                className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2 shadow-lg"
              >
                Book Your Experience
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
