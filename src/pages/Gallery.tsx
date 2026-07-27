import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { galleryItems, categories } from "../data/gallery";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Visual Inspiration
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold text-ivory leading-tight">
              Our Gallery
            </motion.h1>
            <motion.div variants={fadeUp} className="divider-rose-gold mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-ivory sticky top-16 md:top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex items-center justify-center gap-2 md:gap-4"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 md:px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-rose-gold text-ivory shadow-md"
                    : "bg-transparent text-charcoal/60 hover:text-charcoal hover:bg-ivory-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                layout
                className={`relative img-hover-zoom rounded-lg overflow-hidden group ${
                  index === 0 || index === 5
                    ? "md:col-span-2 md:row-span-2 aspect-square"
                    : "aspect-square"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <div>
                    <p className="text-ivory font-serif text-sm font-medium">{item.category}</p>
                    <p className="text-ivory/70 text-xs">{item.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Want to See These Results on You?
            </motion.p>
            <motion.h3 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Your Transformation Awaits
            </motion.h3>
            <motion.p variants={fadeUp} className="text-charcoal/60 text-lg mb-8">
              Every image in our gallery represents a real client's journey. Book your appointment and start your own transformation story.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/contact"
                className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
              >
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
