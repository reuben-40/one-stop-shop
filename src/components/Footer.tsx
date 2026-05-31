/* ==========================================
   FOOTER — Used by: App.tsx (layout)
   Related to: pages (links)
   ========================================== */

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* -- Brand column -- */}
          <div>
            <h3 className="font-brand text-xl font-bold text-gradient mb-3">Shopify</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your one-stop destination for quality products across every category. Fast delivery, great prices, and exceptional service.
            </p>
          </div>

          {/* -- Quick links -- */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/cart" className="text-sm text-muted-foreground hover:text-primary transition-colors">Cart</Link></li>
              <li><Link to="/signup" className="text-sm text-muted-foreground hover:text-primary transition-colors">Sign Up</Link></li>
              <li><Link to="/OrderHistory" className="text-sm text-muted-foreground hover:text-primary transition-colors">Order History</Link></li>
            </ul>
          </div>

          {/* -- Contact info -- */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4">Get In Touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@shopify-express.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Mon–Fri, 9AM – 6PM EST</li>
            </ul>
          </div>
        </div>

        {/* -- Bottom bar -- */}
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © 2026 Shopify Express. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
