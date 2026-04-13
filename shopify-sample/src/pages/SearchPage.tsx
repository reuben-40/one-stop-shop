/* ==========================================
   SEARCH RESULTS PAGE — Shows products matching search query
   Related to: Navbar (search input), products data, ProductCard
   URL: /search?q=query
   ========================================== */

import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";
import { searchProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = searchProducts(query);

  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="font-display text-3xl font-bold text-foreground mb-2">
        Search Results
      </h1>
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
    </main>
  );
};

export default SearchPage;
