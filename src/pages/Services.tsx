import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Star } from "lucide-react";
import { services } from "../data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Services() {
  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon styling stations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              What We Offer
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold text-ivory leading-tight">
              Our Services
            </motion.h1>
            <motion.div variants={fadeUp} className="divider-rose-gold mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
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
              Tailored for You
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
              Signature Treatments
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-rose-gold mx-auto mb-4" />
            <motion.p variants={fadeUp} className="text-charcoal/60 text-lg max-w-2xl mx-auto">
              Every service at Hair Attitude Group is designed to deliver exceptional results while 
              prioritising your hair's health and your personal vision. Discover our four signature offerings below.
            </motion.p>
          </motion.div>

          {/* Service Cards */}
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={stagger}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <motion.div
                  variants={fadeUp}
                  className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <div className="rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/10">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[300px] md:h-[400px] lg:h-[450px] object-cover"
                    />
                  </div>
                  {/* Price Badge */}
                  <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-charcoal rounded-xl p-5 shadow-xl">
                    <p className="text-rose-gold font-serif text-2xl font-bold">{service.startingPrice}</p>
                    <p className="text-ivory/60 text-xs">{service.priceNote}</p>
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  variants={fadeUp}
                  className={`lg:py-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <p className="text-rose-gold tracking-[0.2em] uppercase text-xs font-medium mb-3">
                    {service.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
                    {service.title}
                  </h3>
                  <div className="divider-rose-gold mb-6" />
                  <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Ideal For */}
                  <div className="bg-ivory rounded-xl p-5 mb-6 border border-ivory-dark">
                    <p className="text-charcoal/50 text-xs tracking-wider uppercase font-medium mb-2">Ideal For</p>
                    <p className="text-charcoal/80 text-sm leading-relaxed">{service.idealFor}</p>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-1.5 bg-rose-gold/10 border border-rose-gold/20 rounded-full px-4 py-2 text-sm text-charcoal/80"
                      >
                        <Check className="w-3.5 h-3.5 text-rose-gold" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-6 py-3 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
                  >
                    Book This Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-16 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-1 mb-4">
              <Star className="w-5 h-5 fill-rose-gold text-rose-gold" />
              <Star className="w-5 h-5 fill-rose-gold text-rose-gold" />
              <Star className="w-5 h-5 fill-rose-gold text-rose-gold" />
              <Star className="w-5 h-5 fill-rose-gold text-rose-gold" />
              <Star className="w-5 h-5 fill-rose-gold text-rose-gold" />
            </motion.div>
            <motion.h3 variants={fadeUp} className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-4">
              Honest Pricing, Exceptional Quality
            </motion.h3>
            <motion.p variants={fadeUp} className="text-charcoal/60 text-base md:text-lg leading-relaxed mb-8">
              All prices are starting rates and may vary based on hair length, thickness, and the specific treatment 
              selected. We believe in transparent, honest pricing — no hidden fees, no upselling pressure. During your 
              consultation, we'll provide a clear quote before any work begins. Our signature RM55 Cut & Shampoo 
              represents our commitment to making premium quality accessible to everyone.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/contact"
                className="btn-luxury bg-charcoal hover:bg-charcoal-light text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
              >
                Get a Personalised Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon"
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
          <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-ivory mb-4">
            Ready to Transform Your Look?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ivory/60 text-lg mb-8">
            Book your appointment today and experience the Hair Attitude difference.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link
              to="/contact"
              className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2 shadow-lg"
            >
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
