export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string;
  startingPrice: string;
  priceNote: string;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "rebonding",
    title: "Hair Rebonding",
    subtitle: "Silk-Smooth Perfection",
    description:
      "Our signature rebonding treatment transforms even the most stubbornly curly or frizzy hair into cascading, mirror-like silk. Using premium Japanese-formulated products and meticulous multi-step processing, our stylists achieve results that remain beautifully straight for months — without compromising hair health.",
    idealFor: "Those seeking permanently straight, frizz-free hair with a glossy, natural finish that lasts 6–8 months",
    startingPrice: "RM 150",
    priceNote: "Price varies by hair length and thickness",
    image: "https://images.pexels.com/photos/3993290/pexels-photo-3993290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: ["Japanese-grade formulas", "6–8 month lasting results", "Frizz elimination", "Mirror-like shine"],
  },
  {
    id: "straightening",
    title: "Hair Straightening",
    subtitle: "Elegant & Effortless",
    description:
      "For those who desire beautifully straight hair with natural movement and body, our professional straightening services offer a gentler alternative to rebonding. Whether thermal smoothing or keratin-infused treatments, we tailor each session to your hair type, preserving volume while banishing unwanted texture.",
    idealFor: "Clients who want straight, manageable hair while retaining some natural volume and bounce",
    startingPrice: "RM 120",
    priceNote: "Thermal and keratin options available",
    image: "https://images.pexels.com/photos/30661047/pexels-photo-30661047.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: ["Keratin-infused options", "Volume preservation", "Natural movement", "Thermal smoothing"],
  },
  {
    id: "coloring",
    title: "Hair Coloring",
    subtitle: "Vibrant & Long-Lasting",
    description:
      "From sun-kissed balayage to bold editorial colour, our colour artists deliver results that are nothing short of extraordinary. Clients consistently praise the vibrancy and longevity of our colour work — rich, dimensional hues that stay true for weeks. We use only salon-grade, low-damage formulas that protect your hair while delivering stunning colour depth.",
    idealFor: "Anyone seeking vibrant, dimensional, long-lasting colour — from subtle highlights to full transformations",
    startingPrice: "RM 100",
    priceNote: "Balayage, ombré, and full colour priced individually",
    image: "https://images.pexels.com/photos/4981460/pexels-photo-4981460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: ["Salon-grade low-damage formulas", "Weeks of lasting vibrancy", "Balayage & ombré specialists", "Dimensional colour depth"],
  },
  {
    id: "cuts",
    title: "Precision Cuts & Styling",
    subtitle: "Crafted for You",
    description:
      "Every haircut at Hair Attitude begins with a conversation — understanding your lifestyle, face shape, and personal aesthetic before a single strand is touched. Our stylists blend technical precision with artistic intuition, creating cuts that not only look impeccable in the salon but fall perfectly day after day. Our signature RM55 Cut & Shampoo offers extraordinary value without any compromise on quality.",
    idealFor: "Those who want a haircut that feels custom-designed — precise, flattering, and effortlessly maintainable",
    startingPrice: "RM 55",
    priceNote: "Cut & Shampoo — exceptional value, zero compromise",
    image: "https://images.pexels.com/photos/7819723/pexels-photo-7819723.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    features: ["Face-shape analysis", "Lifestyle-informed design", "RM55 Cut & Shampoo", "Zero compromise on quality"],
  },
];
