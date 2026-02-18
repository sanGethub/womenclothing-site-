
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Dresses' | 'Tops' | 'Bottoms' | 'Outerwear' | 'Accessories' | 'New Arrivals';
  image: string;
  description: string;
  brand?: string;
}

export interface Announcement {
  id: number;
  text: string;
  link?: string;
}

export interface Brand {
  name: string;
  logo: string;
}
