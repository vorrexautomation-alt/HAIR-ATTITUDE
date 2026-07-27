import { motion } from "framer-motion";
import { Sparkles, Heart, Shield, Award, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const values = [
  {
    icon: Sparkles,
    title: "Artistry",
    description: "We treat every haircut and colour as a creative act — combining technical mastery with an artist's eye for beauty, balance, and proportion.",
  },
  {
    icon: Shield,
    title: "Cleanliness",
    description: "An immaculate environment isn't a luxury — it's a standard. Our salon is maintained to the highest hygiene protocols, ensuring every visit feels safe and serene.",
  },
  {
    icon: Heart,
    title: "Warmth",
    description: "Premium doesn't mean pretentious. From your first step inside, you'll feel genuine care — attentive listening, honest advice, and a welcoming spirit that puts you at ease.",
  },
  {
    icon: Award,
    title: "Professionalism",
    description: "Our stylists bring years of training and continuous education to every appointment. We stay ahead of trends, techniques, and products — so you always receive world-class care.",
  },
];

const team = [
  {
    name: "Master Stylist",
    role: "Lead Colour Artist & Rebonding Specialist",
    image: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "A decade of mastery in vibrant colour work and precision rebonding. Known for achieving results that clients describe as 'the best they've ever had.'",
  },
  {
    name: "Senior Stylist",
    role: "Precision Cuts & Hair Design",
    image: "https://images.pexels.com/photos/7819723/pexels-photo-7819723.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Specialises in lifestyle-informed haircuts — designs that consider your face shape, daily routine, and personal aesthetic to create cuts that work effortlessly.",
  },
  {
    name: "Treatment Specialist",
    role: "Straightening & Hair Health",
    image: "https://images.pexels.com/photos/8468038/pexels-photo-8468038.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Expert in keratin treatments and thermal straightening, with an unwavering focus on preserving hair health while achieving silky, manageable results.",
  },
];

export default function About() {
  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Our Story
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold text-ivory leading-tight">
              About Hair Attitude
            </motion.h1>
            <motion.div variants={fadeUp} className="divider-rose-gold mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className="py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div variants={fadeUp}>
              <p className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
                The Philosophy
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
                More Than a Salon —<br />
                <span className="text-rose-gold italic">A Standard of Care</span>
              </h2>
              <div className="divider-rose-gold mb-8" />
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
                Hair Attitude Group was born from a simple conviction: that every person who walks into a salon deserves 
                to feel heard, respected, and genuinely cared for — not just serviced. In the heart of Kuala Lumpur, 
                inside Pudu Plaza, we created a space where technical excellence and human warmth coexist without compromise.
              </p>
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
                Our approach begins with listening. We believe the best transformations start not with scissors or colour, 
                but with understanding — your lifestyle, your preferences, your hair's unique character. From there, our 
                stylists bring years of expertise and an artist's precision to every appointment.
              </p>
              <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-8">
                The result is a salon experience that clients describe as "immaculate yet comfortable" — where 5.0-star 
                quality meets honest, accessible pricing. Where premium feels welcoming, not exclusive. Where every visit 
                leaves you looking and feeling your absolute best.
              </p>
              <Link
                to="/contact"
                className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
              >
                Book Your Visit
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img
                  src="https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800"
                  alt="Luxury salon interior"
                  className="w-full h-[300px] md:h-[350px] object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/7195812/pexels-photo-7195812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=500"
                    alt="Salon backwash station"
                    className="w-full h-[200px] md:h-[250px] object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=500"
                    alt="Salon styling stations"
                    className="w-full h-[200px] md:h-[250px] object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Brand Values */}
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
              What We Stand For
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
              Our Values
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-rose-gold mx-auto" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                className="bg-charcoal-light border border-charcoal-lighter rounded-xl p-8 text-center hover:border-rose-gold/30 transition-all duration-500 group"
              >
                <div className="w-14 h-14 rounded-full bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center mb-6 mx-auto group-hover:bg-rose-gold/20 transition-colors duration-300">
                  <value.icon className="w-6 h-6 text-rose-gold" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-ivory mb-4">{value.title}</h3>
                <p className="text-ivory/60 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
              The People Behind the Art
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
              Our Stylists
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-rose-gold mx-auto mb-4" />
            <motion.p variants={fadeUp} className="text-charcoal/60 text-lg max-w-xl mx-auto">
              Each member of our team brings specialised expertise, genuine warmth, and an unwavering commitment to your satisfaction.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="bg-cream rounded-xl overflow-hidden shadow-lg border border-ivory-dark group"
              >
                <div className="img-hover-zoom h-[280px] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-1 group-hover:text-rose-gold transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-rose-gold text-sm font-medium mb-4">{member.role}</p>
                  <p className="text-charcoal/60 text-sm leading-relaxed">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-rose-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <motion.div variants={fadeUp}>
              <div className="flex items-center justify-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-ivory text-ivory" />
                ))}
              </div>
              <p className="text-ivory font-serif text-3xl font-bold">5.0</p>
              <p className="text-ivory/80 text-sm">Google Rating</p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-ivory font-serif text-3xl font-bold">2,508</p>
              <p className="text-ivory/80 text-sm mt-2">Verified Reviews</p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-ivory font-serif text-3xl font-bold">10+</p>
              <p className="text-ivory/80 text-sm mt-2">Years of Excellence</p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <p className="text-ivory font-serif text-3xl font-bold">3,000+</p>
              <p className="text-ivory/80 text-sm mt-2">Happy Clients</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
