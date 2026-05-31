/* ==========================================
   PRODUCTS DATA
   Categories are kept local (UI navigation only).
   Products are fetched from the backend — no longer stored here.
   ========================================== */

// ── Types ──────────────────────────────────────────────────────────────────

export interface Product {
  id:          number;   // backend uses numeric IDs
  name:        string;
  description: string;
  price:       number;
  image_url:   string;
  stock:       number;
  category:    string;
}

export interface Category {
  id:   string;
  slug: string;
  name: string;
  image: string;
}

// ── Categories (local — UI navigation only) ────────────────────────────────

export const categories: Category[] = [
  { id: "electronics", slug: "electronics", name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" },
  { id: "clothing",    slug: "clothing",    name: "Clothing",    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" },
  { id: "home",        slug: "home",        name: "Home & Garden", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" },
  { id: "sports",      slug: "sports",      name: "Sports",      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400" },
];

// ── Search helper (works on a list fetched from the backend) ───────────────

export const searchProducts = (products: Product[], query: string): Product[] => {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};