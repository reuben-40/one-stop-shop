/* ==========================================
   NAVBAR — Used by: App.tsx (layout)
   Related to: CartContext (cart count), SearchResults page
   Contains: brand name, nav links, search, cart icon
   ========================================== */

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // -- Handle search submission --
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* -- Brand name (left) -- */}
        <Link to="/" className="font-brand text-2xl font-bold text-gradient tracking-wider">
          Shopify
        </Link>

        {/* -- Desktop nav links (center) -- */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            About Us
          </Link>
          <Link to="/signup" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Sign Up
          </Link>
          <Link to="/OrderHistory" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Order History
          </Link>
        </div>

        {/* -- Right section: search, cart, mobile menu -- */}
        <div className="flex items-center gap-3">
          {/* Search */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="bg-secondary text-foreground px-3 py-1.5 rounded-md text-sm w-40 md:w-56 outline-none focus:ring-1 focus:ring-primary"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={18} />
              </button>
            </form>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="p-2 text-foreground/70 hover:text-primary transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
          )}

          {/* Cart icon with badge */}
          <Link to="/cart" className="relative p-2 text-foreground/70 hover:text-primary transition-colors" aria-label="Cart">
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground/70 hover:text-primary"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* -- Mobile menu dropdown -- */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-4 space-y-3">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-foreground/80 hover:text-primary">
            Home
          </Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-foreground/80 hover:text-primary">
            About Us
          </Link>
          <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="block text-sm text-foreground/80 hover:text-primary">
            Cart ({totalItems})
          </Link>
          <Link to="/signup" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
