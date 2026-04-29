/* ==========================================
   CART PAGE — Shows items in cart with totals and checkout
   Related to: CartContext (items, remove, update, clear, totals)
   Auth-guarded: redirects to /signup if user is not logged in
   ========================================== */
 
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
 

 
// ── Helper: check if user is authenticated ──────────────────────────────────
// Adjust this to match how your app stores auth state.
// Common options:
//   localStorage.getItem("token")        ← JWT token
//   localStorage.getItem("user")         ← serialised user object
//   sessionStorage.getItem("token")      ← session-scoped token
const isAuthenticated = () => {
  return Boolean(localStorage.getItem("token")); // ← change key if needed
};
// ────────────────────────────────────────────────────────────────────────────
 
const CartPage = () => {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
 
  // -- Auth guard: redirect to /signup if not logged in --
  useEffect(() => {
    if (!isAuthenticated()) {
      toast.error("Please sign up or log in to view your cart.");
      navigate("/signup", { replace: true });
    }
  }, [navigate]);
 
  // Don't render anything while redirecting
  if (!isAuthenticated()) return null;
 
  // -- Handle checkout --
  const handleCheckout = () => {
    toast.success(`Order placed! Total: $${totalPrice.toFixed(2)}. Thank you for shopping with us!`);
    clearCart();
  };
 
  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh]">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>
 
      <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
        Your Cart
      </h1>
 
      {/* -- Empty cart state -- */}
      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">Your cart is empty</p>
          <Link to="/" className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm btn-glow">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* -- Cart items list -- */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-card border border-border rounded-xl p-4 flex gap-4 items-center">
                {/* Item image */}
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
 
                {/* Item details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-sm font-semibold text-foreground truncate">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">${item.price.toFixed(2)} each</p>
 
                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
 
                {/* Price and remove */}
                <div className="text-right flex flex-col items-end gap-2">
                  <span className="text-lg font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-destructive hover:text-destructive/80 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
 
          {/* -- Order summary sidebar -- */}
          <div className="bg-card border border-border rounded-xl p-6 h-fit sticky top-24">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate pr-2">{item.name} × {item.quantity}</span>
                  <span className="text-foreground font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm btn-glow"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
 
export default CartPage;
 