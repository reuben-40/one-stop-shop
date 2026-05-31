/* ==========================================
   SEARCH RESULTS PAGE — Shows products matching search query
   Related to: Navbar (search input), ProductCard
   URL: /search?q=query
   ========================================== */

import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";
import { searchProducts } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const API = import.meta.env.VITE_API_URL;

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState("");

  // Fetch all products once, then filter client-side
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API}/api/products`);
        if (!res.ok) throw new Error("Failed to load products");
        const data: Product[] = await res.json();
        setAllProducts(data);
      } catch {
        setError("Could not connect to server.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []); // fetch once on mount

  // Re-filter whenever query or allProducts changes
  const results = searchProducts(allProducts, query);

  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="font-display text-3xl font-bold text-foreground mb-2">
        Search Results
      </h1>

      {/* Loading state */}
      {loading && (
        <p className="text-muted-foreground text-sm mt-8">Searching...</p>
      )}

      {/* Error state */}
      {!loading && error && (
        <p className="text-muted-foreground text-sm mt-8">{error}</p>
      )}

      {/* Results */}
      {!loading && !error && (
        <>
          <p className="text-muted-foreground text-sm mb-8">
            {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
          </p>

          {results.length === 0 ? (
            <div className="text-center py-20">
              <SearchX size={64} className="mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No products found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default SearchPage;