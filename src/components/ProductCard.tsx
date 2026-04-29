/* ==========================================
   PRODUCT CARD — Used by: CategoryPage, SearchResults
   Related to: CartContext (addToCart), Product type
   Displays a single product with image, name, price, description, and add-to-cart.
   ========================================== */

import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  // -- Handle add to cart with brief confirmation --
  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden card-hover flex flex-col">
      {/* -- Product image -- */}
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* -- Product details -- */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-sm font-semibold text-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* -- Price and add to cart -- */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
              added
                ? "bg-accent/20 text-accent"
                : "bg-primary text-primary-foreground hover:opacity-90 btn-glow"
            }`}
          >
            {added ? <Check size={14} /> : <ShoppingCart size={14} />}
            {added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
