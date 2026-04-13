/* ==========================================
   CATEGORY PAGE — Shows products filtered by category
   Related to: products data, ProductCard, CartContext
   ========================================== */

import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();

  const category = categories.find((c) => c.slug === slug);
  const filtered = products.filter((p) => p.category === slug);

  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      {/* -- Back link -- */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      {/* -- Category heading -- */}
      <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
        {category?.name ?? slug}
      </h1>
      <p className="text-muted-foreground text-sm mb-8">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
      </p>

      {/* -- Products grid -- */}
      {filtered.length === 0 ? (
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
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default CategoryPage;