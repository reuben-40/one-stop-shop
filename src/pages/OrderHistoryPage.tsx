/* ==========================================
   ORDER HISTORY PAGE — Shows logged-in user's past orders
   Related to: /api/orders endpoint, JWT auth
   Auth-guarded: redirects to /signup if not logged in
   ========================================== */

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, PackageX, ShoppingBag } from "lucide-react";

const API = import.meta.env.VITE_API_URL;

interface Order {
  order_id:    number;
  product:     string;
  quantity:    number;
  date_ordered: string;
}

const OrderHistoryPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders]   = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signup", { replace: true });
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch(`${API}/api/orders`, {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}` },
        });

        if (res.status === 401) {
          // Token expired — redirect to login
          localStorage.removeItem("token");
          navigate("/signup", { replace: true });
          return;
        }

        if (!res.ok) throw new Error("Failed to load orders");

        const data: Order[] = await res.json();
        setOrders(data);
      } catch {
        setError("Could not load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  // Format ISO date string to readable format
  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString("en-US", {
      year:  "numeric",
      month: "long",
      day:   "numeric",
      hour:  "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <main className="pt-24 container mx-auto px-4 min-h-[70vh] pb-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
        Order History
      </h1>

      {/* Loading */}
      {loading && (
        <p className="text-muted-foreground text-sm">Loading your orders...</p>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex flex-col items-center py-20 gap-4">
          <PackageX size={48} className="text-destructive/50" />
          <p className="text-muted-foreground">{error}</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && orders.length === 0 && (
        <div className="text-center py-20">
          <ShoppingBag size={64} className="mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">You haven't placed any orders yet.</p>
          <Link
            to="/"
            className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium text-sm"
          >
            Start Shopping
          </Link>
        </div>
      )}

      {/* Orders list */}
      {!loading && !error && orders.length > 0 && (
        <div className="space-y-4 max-w-2xl">
          {orders.map((order) => (
            <div
              key={order.order_id}
              className="bg-card border border-border rounded-xl p-5 flex items-center justify-between gap-4"
            >
              {/* Order info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground truncate">{order.product}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDate(order.date_ordered)}
                </p>
              </div>

              {/* Quantity badge */}
              <div className="text-right flex-shrink-0">
                <span className="text-sm font-medium text-foreground">
                  Qty: {order.quantity}
                </span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Order #{order.order_id}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default OrderHistoryPage;