/* ==========================================
   APP — Root component
   Related to: All pages, Navbar, Footer, CartContext
   Sets up routing, providers, and global layout.
   ========================================== */

import { Toaster } from "./components/ui/Toaster";
import { useEffect, useState } from "react";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import SearchPage from "./pages/SearchPage";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/SignUp";
import OrderHistoryPage from "./pages/OrderHistoryPage";

const queryClient = new QueryClient();
const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);

    if (!token) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    fetch(`${API}/api/me`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
        }
      })
      .catch(() => {
        // Network error or timeout — keep user logged in optimistically
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/category/:slug" element={<CategoryPage />} />

              {/* Auth-guarded routes */}
              <Route
                path="/cart"
                element={isLoggedIn ? <CartPage /> : <Navigate to="/signup" replace />}
              />
              <Route
                path="/orders"
                element={isLoggedIn ? <OrderHistoryPage /> : <Navigate to="/signup" replace />}
              />

              <Route path="/about" element={<AboutPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}