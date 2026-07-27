export interface GalleryItem {
  id: number;
  image: string;
  alt: string;
  category: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    image: "https://images.pexels.com/photos/7195803/pexels-photo-7195803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Luxury salon interior with leather chairs and mirrors",
    category: "Interior",
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/3993323/pexels-photo-3993323.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Professional hair coloring treatment",
    category: "Styling",
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/35267456/pexels-photo-35267456.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Beautiful long straight hair result",
    category: "Transformation",
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Elegant salon styling stations",
    category: "Interior",
  },
  {
    id: 5,
    image: "https://images.pexels.com/photos/4981460/pexels-photo-4981460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Hair coloring close-up process",
    category: "Styling",
  },
  {
    id: 6,
    image: "https://images.pexels.com/photos/7440067/pexels-photo-7440067.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Beautiful blonde hair transformation",
    category: "Transformation",
  },
  {
    id: 7,
    image: "https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Chic modern salon interior with black and white decor",
    category: "Interior",
  },
  {
    id: 8,
    image: "https://images.pexels.com/photos/7819723/pexels-photo-7819723.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Stylist consulting with client",
    category: "Styling",
  },
  {
    id: 9,
    image: "https://images.pexels.com/photos/8468038/pexels-photo-8468038.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Hair dye application by professional",
    category: "Styling",
  },
  {
    id: 10,
    image: "https://images.pexels.com/photos/9475715/pexels-photo-9475715.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    alt: "Long silky hair after treatment",
    category: "Transformation",
  },
  {
    id: 11,
    image: "https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Contemporary salon interior with sleek chairs",
    category: "Interior",
  },
  {
    id: 12,
    image: "https://images.pexels.com/photos/7195812/pexels-photo-7195812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: "Backwash station with modern design",
    category: "Interior",
  },
];

export const categories = ["All", "Interior", "Styling", "Transformation"];
