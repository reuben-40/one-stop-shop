/* ==========================================
   CATEGORY GRID — Used by: HomePage (Index)
   Related to: categories data, CategoryPage (links to)
   Displays all categories as clickable cards linking to their pages.
   ========================================== */

import { Link } from "react-router-dom";
import { categories } from "@/data/products";

const CategoryGrid = () => {
  return (
    <section className="mt-16">
      {/* -- Section heading -- */}
      <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
        Shop by Category
      </h2>
      <p className="text-muted-foreground text-sm mb-8">
        Browse our curated collection across all categories
      </p>

      {/* -- Category cards grid -- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/category/${cat.slug}`}
            className="group card-hover rounded-xl overflow-hidden bg-card border border-border relative"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {/* Category image */}
            <div className="aspect-square overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            {/* Category name overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-4">
              <h3 className="font-display text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;