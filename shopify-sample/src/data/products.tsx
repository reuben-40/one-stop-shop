export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  image: string;
}

export const categories: Category[] = [
  { id: "electronics", slug: "electronics", name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" },
  { id: "clothing", slug: "clothing", name: "Clothing", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" },
  { id: "home", slug: "home", name: "Home & Garden", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" },
  { id: "sports", slug: "sports", name: "Sports", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
];

export const products: Product[] = [
  { id: "1", name: "Wireless Headphones", description: "Premium sound quality with noise cancellation.", price: 99.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", category: "electronics" },
  { id: "2", name: "Running Shoes", description: "Lightweight and comfortable for all terrains.", price: 79.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", category: "sports" },
  { id: "3", name: "Minimalist Watch", description: "Elegant design with Swiss movement.", price: 149.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", category: "clothing" },
  { id: "4", name: "Ceramic Mug Set", description: "Handcrafted mugs for your morning coffee.", price: 34.99, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400", category: "home" },
  { id: "5", name: "Laptop Stand", description: "Adjustable aluminum stand for any laptop.", price: 49.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", category: "electronics" },
  { id: "6", name: "Yoga Mat", description: "Non-slip surface with alignment guides.", price: 44.99, image: "https://images.unsplash.com/photo-1601925228008-f7a20c1f1e33?w=400", category: "sports" },
  { id: "7", name: "Linen Shirt", description: "Breathable linen for warm days.", price: 59.99, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400", category: "clothing" },
  { id: "8", name: "Scented Candle", description: "Hand-poured soy wax with natural fragrances.", price: 24.99, image: "https://images.unsplash.com/photo-1602607444097-ea79cc3b4aae?w=400", category: "home" },
];

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};