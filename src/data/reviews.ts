export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  highlight: string;
  service: string;
  date: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    author: "Sarah L.",
    rating: 5,
    text: "The best haircut I've ever had — and I've been to salons across three countries. My stylist listened to exactly what I wanted, then delivered something even better. The attention to detail is extraordinary. I walked out feeling like a completely different person.",
    highlight: "Best haircut across three countries",
    service: "Precision Cut & Styling",
    date: "2 weeks ago",
  },
  {
    id: 2,
    author: "Michelle T.",
    rating: 5,
    text: "I was nervous about rebonding — worried it would look flat or damage my hair. The team here explained every step patiently and the result was stunning. My hair is pin-straight, glossy, and still has body at the roots. Six months later, it still looks freshly done.",
    highlight: "Stunning rebonding — still perfect 6 months later",
    service: "Hair Rebonding",
    date: "1 month ago",
  },
  {
    id: 3,
    author: "Amanda K.",
    rating: 5,
    text: "The colour work here is genuinely the most vibrant I've experienced. I've had balayage done at other salons that faded within weeks, but my Hair Attitude colour is still rich and dimensional months later. The stylists really understand how to make colour last.",
    highlight: "Most vibrant colour — still rich months later",
    service: "Hair Coloring",
    date: "3 weeks ago",
  },
  {
    id: 4,
    author: "Jasmine W.",
    rating: 5,
    text: "What sets this salon apart isn't just the technical skill — it's the atmosphere. Immaculate, comfortable, genuinely welcoming. No pretentious vibes, just professional warmth. And the pricing is refreshingly honest. RM55 for a cut and shampoo that rivals what others charge triple for.",
    highlight: "Refreshingly honest pricing — RM55 rivals triple elsewhere",
    service: "Cut & Shampoo",
    date: "1 week ago",
  },
  {
    id: 5,
    author: "Rachel P.",
    rating: 5,
    text: "I brought in a reference photo for an ash-brown ombré and they nailed it perfectly. The transition is seamless, the tone is exactly right, and my hair feels healthier than before the colour. These people genuinely care about your hair's condition.",
    highlight: "Nailed my ash-brown ombré perfectly",
    service: "Hair Coloring",
    date: "2 months ago",
  },
  {
    id: 6,
    author: "Nadia H.",
    rating: 5,
    text: "As someone with very thick, curly hair, I've always struggled to find stylists who truly understand how to work with my texture. The team at Hair Attitude not only understood — they transformed my hair with a keratin treatment that made it sleek without flattening it entirely. I finally feel confident walking out of a salon.",
    highlight: "Finally — stylists who truly understand curly hair",
    service: "Hair Straightening",
    date: "3 months ago",
  },
  {
    id: 7,
    author: "Catherine M.",
    rating: 5,
    text: "I've been a regular for over a year now and every visit exceeds expectations. The consistency is remarkable — same quality, same warmth, same stunning results every single time. This is what a 5-star rating truly means.",
    highlight: "Remarkable consistency — exceeds expectations every visit",
    service: "Various Services",
    date: "4 months ago",
  },
  {
    id: 8,
    author: "Diana S.",
    rating: 5,
    text: "My stylist took the time to really understand what I wanted before starting. No rushing, no assumptions. The consultation alone made me feel valued — and then the execution was flawless. Premium experience at reasonable prices. This salon is KL's hidden gem.",
    highlight: "Premium experience at reasonable prices — KL's hidden gem",
    service: "Precision Cut & Styling",
    date: "5 months ago",
  },
  {
    id: 9,
    author: "Emily R.",
    rating: 5,
    text: "The straightening result exceeded my expectations completely. My hair has natural movement but zero frizz — exactly what I asked for. The stylist checked in throughout the process and adjusted based on how my hair was responding. That level of care is rare.",
    highlight: "That level of care is rare — exceeded expectations completely",
    service: "Hair Straightening",
    date: "6 months ago",
  },
  {
    id: 10,
    author: "Priya V.",
    rating: 5,
    text: "Walked in with faded, patchy colour from another salon. They corrected it beautifully — even, rich, and dimensional. The colour correction was seamless and my hair actually feels healthier than it did before. Truly expert work.",
    highlight: "Seamless colour correction — healthier hair than before",
    service: "Hair Coloring",
    date: "1 month ago",
  },
];
