import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, MapPin, Clock, Mail, Send, CheckCircle, Star, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const hoursData = [
  { day: "Monday", hours: "10:00 AM – 8:30 PM" },
  { day: "Tuesday", hours: "10:00 AM – 8:30 PM" },
  { day: "Wednesday", hours: "10:00 AM – 8:30 PM" },
  { day: "Thursday", hours: "10:00 AM – 8:30 PM" },
  { day: "Friday", hours: "10:00 AM – 8:30 PM" },
  { day: "Saturday", hours: "10:00 AM – 8:30 PM" },
  { day: "Sunday", hours: "10:00 AM – 8:30 PM" },
];

const serviceOptions = [
  "Hair Rebonding",
  "Hair Straightening",
  "Hair Coloring",
  "Precision Cut & Styling",
  "Cut & Shampoo (RM55)",
  "Balayage / Ombré",
  "Keratin Treatment",
  "Colour Correction",
  "Other (please describe)",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7195811/pexels-photo-7195811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1400"
            alt="Salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.p variants={fadeUp} className="text-rose-gold-light tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
              Get in Touch
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-6xl font-bold text-ivory leading-tight">
              Book Your Visit
            </motion.h1>
            <motion.div variants={fadeUp} className="divider-rose-gold mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Booking Form */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.div variants={fadeUp}>
                <p className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
                  Visit Us
                </p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
                  We'd Love to<br />
                  <span className="text-rose-gold italic">See You</span>
                </h2>
                <div className="divider-rose-gold mb-8" />
              </motion.div>

              {/* Contact Cards */}
              <motion.div variants={fadeUp} className="space-y-4 mb-8">
                {/* Phone */}
                <a
                  href="tel:+60162350968"
                  className="flex items-center gap-4 bg-ivory rounded-xl p-5 border border-ivory-dark hover:border-rose-gold/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center group-hover:bg-rose-gold/20 transition-colors">
                    <Phone className="w-5 h-5 text-rose-gold" />
                  </div>
                  <div>
                    <p className="text-charcoal/50 text-xs font-medium mb-1">Call Us Directly</p>
                    <p className="text-charcoal font-semibold text-lg group-hover:text-rose-gold transition-colors">
                      +60 16-235 0968
                    </p>
                  </div>
                </a>

                {/* Address */}
                <a
                  href="https://maps.google.com/?q=Pudu+Plaza+U-D9+Ground+Floor+Jalan+Landak+55100+Kuala+Lumpur+Malaysia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-ivory rounded-xl p-5 border border-ivory-dark hover:border-rose-gold/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center group-hover:bg-rose-gold/20 transition-colors">
                    <MapPin className="w-5 h-5 text-rose-gold" />
                  </div>
                  <div>
                    <p className="text-charcoal/50 text-xs font-medium mb-1">Our Location</p>
                    <p className="text-charcoal font-semibold group-hover:text-rose-gold transition-colors">
                      Pudu Plaza, U-D9, Ground Floor
                    </p>
                    <p className="text-charcoal/60 text-sm">Jalan Landak, 55100 Kuala Lumpur</p>
                    <p className="text-charcoal/50 text-xs">Floor 0, Hotel Pudu Plaza</p>
                  </div>
                </a>

                {/* Email */}
                <div className="flex items-center gap-4 bg-ivory rounded-xl p-5 border border-ivory-dark">
                  <div className="w-12 h-12 rounded-full bg-rose-gold/10 border border-rose-gold/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-rose-gold" />
                  </div>
                  <div>
                    <p className="text-charcoal/50 text-xs font-medium mb-1">Online Booking</p>
                    <p className="text-charcoal font-semibold">Use the form below</p>
                  </div>
                </div>
              </motion.div>

              {/* Hours Table */}
              <motion.div variants={fadeUp} className="bg-ivory rounded-xl p-6 border border-ivory-dark">
                <div className="flex items-center gap-2 mb-5">
                  <Clock className="w-5 h-5 text-rose-gold" />
                  <h3 className="font-serif text-lg font-semibold text-charcoal">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  {hoursData.map((item) => (
                    <div key={item.day} className="flex items-center justify-between text-sm">
                      <span className="text-charcoal/60 font-medium">{item.day}</span>
                      <span className="text-charcoal font-semibold">{item.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-ivory-dark">
                  <p className="text-charcoal/50 text-xs">
                    <Star className="w-3 h-3 text-rose-gold inline mr-1" />
                    Open daily · Walk-ins welcome · Appointments recommended
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Booking Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.div variants={fadeUp}>
                <p className="text-rose-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium mb-4">
                  Reserve Your Spot
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
                  Book an Appointment
                </h2>
                <div className="divider-rose-gold mb-8" />
              </motion.div>

              {!submitted ? (
                <motion.form variants={fadeUp} onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-charcoal/70 text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Full name"
                      className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal placeholder:text-charcoal/40 text-sm transition-all duration-300"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-charcoal/70 text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+60 XXX-XXX XXXX"
                      className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal placeholder:text-charcoal/40 text-sm transition-all duration-300"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-charcoal/70 text-sm font-medium mb-2">Preferred Service</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal text-sm transition-all duration-300 appearance-none"
                    >
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-charcoal/70 text-sm font-medium mb-2">Preferred Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal text-sm transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-charcoal/70 text-sm font-medium mb-2">Preferred Time</label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal text-sm transition-all duration-300 appearance-none"
                      >
                        <option value="" disabled>Select time</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="20:00">8:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-charcoal/70 text-sm font-medium mb-2">Additional Notes (Optional)</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any special requests or information about your hair..."
                      className="w-full px-4 py-3 bg-ivory border border-ivory-dark rounded-xl text-charcoal placeholder:text-charcoal/40 text-sm transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory w-full py-4 rounded-xl font-semibold tracking-wide flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    Request Appointment
                  </button>

                  <p className="text-charcoal/40 text-xs text-center">
                    We'll confirm your appointment via phone within 24 hours. Walk-ins are also welcome during operating hours.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="bg-ivory rounded-xl p-8 border border-rose-gold/20 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-rose-gold mx-auto mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                    Appointment Request Received
                  </h3>
                  <p className="text-charcoal/60 text-base leading-relaxed mb-6">
                    Thank you, {formData.name}! We've received your request for a <strong>{formData.service}</strong> appointment 
                    on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>. Our team will call you at 
                    <strong> {formData.phone}</strong> within 24 hours to confirm.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href="tel:+60162350968"
                      className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-6 py-3 rounded-full font-semibold tracking-wide inline-flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      Call Us Now
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl overflow-hidden shadow-xl border border-ivory-dark"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.0803!2d101.1525!3d3.1352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc37a5e0f9d7b3%3A0x5a1f2b8dd0f0!2sPudu+Plaza%2C+Jalan+Landak%2C+Kuala+Lumpur!5e0!3m2!1sen!2smy!4v1700000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hair Attitude Group Location - Pudu Plaza, Kuala Lumpur"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-charcoal">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-3xl mx-auto px-4 sm:px-6 text-center"
        >
          <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-4xl font-bold text-ivory mb-4">
            Prefer to Call?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ivory/60 text-lg mb-8">
            Our team is available daily from 10 AM to 8:30 PM. We'd love to hear from you.
          </motion.p>
          <motion.div variants={fadeUp}>
            <a
              href="tel:+60162350968"
              className="btn-luxury bg-rose-gold hover:bg-rose-gold-dark text-ivory px-8 py-4 rounded-full font-semibold tracking-wide inline-flex items-center gap-3 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              +60 16-235 0968
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
