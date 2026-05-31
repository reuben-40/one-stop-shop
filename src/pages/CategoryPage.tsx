/* ==========================================
   CATEGORY PAGE — Shows products filtered by category
   Fetches all products from backend, filters by category slug.
   Related to: CartContext, ProductCard
   ========================================== */

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, PackageX } from "lucide-react";
import { categories } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const API = import.meta.env.VITE_API_URL;

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  const category = categories.find((c) => c.slug === slug);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API}/api/products`);
        if (!res.ok) throw new Error("Failed to load products");
        const data: Product[] = await res.json();
        // Filter by category on the frontend
        // (add a ?category= query param to your backend later if the list grows large)
        setProducts(data.filter((p) => p.category === slug));
      } catch {
        setError("Could not load products. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]); // re-fetch when category changes

  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      {/* Category heading */}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
        {category?.name ?? slug}
      </h1>

      {/* Loading state */}
      {loading && (
        <p className="text-muted-foreground text-sm mt-8">Loading products...</p>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="flex flex-col items-center py-20 gap-4">
          <PackageX size={48} className="text-destructive/50" />
          <p className="text-muted-foreground">{error}</p>
        </div>
      )}

      {/* Products */}
      {!loading && !error && (
        <>
          <p className="text-muted-foreground text-sm mb-8">
            {products.length} product{products.length !== 1 ? "s" : ""} found
          </p>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No products in this category yet.</p>
              <Link
                to="/"
                className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default CategoryPage;