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
  const { addToCart, items } = useCart();
  const [added, setAdded] = useState(false);

  // How many of this product are already in the cart
  const cartQty    = items.find((i) => i.id === product.id)?.quantity ?? 0;
  const outOfStock = product.stock === 0;
  const maxReached = cartQty >= product.stock;

  const handleAdd = () => {
    if (outOfStock || maxReached) return;

    addToCart({
      id:       product.id,
      name:     product.name,
      price:    product.price,
      quantity: 1,
      image:    product.image_url ?? "",  // map image_url → image for CartContext
      stock:    product.stock,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden card-hover flex flex-col">
      {/* Product image */}
      <div className="aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image_url ?? ""}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Product details */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-sm font-semibold text-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Stock badge */}
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium w-fit mb-3 ${
          outOfStock
            ? "bg-destructive/10 text-destructive"
            : product.stock <= 5
            ? "bg-yellow-100 text-yellow-700"
            : "bg-green-100 text-green-700"
        }`}>
          {outOfStock ? "Out of stock" : `${product.stock} left`}
        </span>

        {/* Price and add to cart */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            disabled={outOfStock || maxReached}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300
              disabled:opacity-40 disabled:cursor-not-allowed ${
              added
                ? "bg-accent/20 text-accent"
                : "bg-primary text-primary-foreground hover:opacity-90 btn-glow"
            }`}
          >
            {added ? <Check size={14} /> : <ShoppingCart size={14} />}
            {outOfStock ? "Out of Stock" : maxReached ? "Max in Cart" : added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;