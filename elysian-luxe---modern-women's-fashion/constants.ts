
import { Product, Announcement } from './types';

export const ANNOUNCEMENTS: Announcement[] = [
  { id: 1, text: "Free Worldwide Shipping on orders over $200" },
  { id: 2, text: "New Spring/Summer Collection is now LIVE" },
  { id: 3, text: "Sign up for 15% off your first purchase" }
];

export const BRANDS: string[] = [
  "CHANEL", "DIOR", "PRADA", "GUCCI", "VALENTINO", "CELINE", "SAINT LAURENT", "LOEWE"
];

export const BANNERS = [
  {
    id: 1,
    title: "Redefining Sophistication",
    subtitle: "The 2024 Collection",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1920",
    cta: "Explore the Catalog"
  },
  {
    id: 2,
    title: "Summer Resonance",
    subtitle: "New Arrivals",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1920",
    cta: "Shop Now"
  },
  {
    id: 3,
    title: "The Art of Layering",
    subtitle: "Limited Edition Outerwear",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1920",
    cta: "View Collection"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Crepe Evening Gown',
    price: 890,
    category: 'Dresses',
    brand: 'DIOR',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    description: 'A floor-length gown crafted from luxurious silk crepe.'
  },
  {
    id: '2',
    name: 'Cashmere Oversized Blazer',
    price: 450,
    category: 'Outerwear',
    brand: 'CELINE',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    description: 'Structured yet soft, this blazer is an essential layering piece.'
  },
  {
    id: '3',
    name: 'Linen Button-Down Shirt',
    price: 185,
    category: 'Tops',
    brand: 'LOEWE',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?auto=format&fit=crop&q=80&w=800',
    description: 'Breathable European linen shirt in a relaxed silhouette.'
  },
  {
    id: '4',
    name: 'High-Waisted Tailored Trousers',
    price: 295,
    category: 'Bottoms',
    brand: 'SAINT LAURENT',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    description: 'Impeccably tailored trousers with a sharp front crease.'
  },
  {
    id: '5',
    name: 'Asymmetric Pleated Skirt',
    price: 320,
    category: 'Bottoms',
    brand: 'PRADA',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
    description: 'Dynamic movements define this pleated midi skirt.'
  },
  {
    id: '6',
    name: 'Gold Link Statement Necklace',
    price: 240,
    category: 'Accessories',
    brand: 'VALENTINO',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-polished 18k gold-plated link necklace.'
  },
  {
    id: '7',
    name: 'Merino Wool Turtleneck',
    price: 210,
    category: 'Tops',
    brand: 'CHANEL',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-fine merino wool sweater in a classic ivory hue.'
  },
  {
    id: '8',
    name: 'Satin Slip Midi Skirt',
    price: 220,
    category: 'Bottoms',
    brand: 'GUCCI',
    image: 'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=800',
    description: 'A bias-cut satin skirt that drapes beautifully.'
  }
];
