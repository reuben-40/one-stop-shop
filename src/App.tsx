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

const queryClient = new QueryClient();
const API = "http://192.168.100.30:5001";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Derive login state synchronously from localStorage first —
    // this means the app renders immediately with the correct auth state
    // without waiting for a network round-trip.
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);

    // Optionally validate the token in the background.
    // If the server says it's expired, log the user out silently.
    if (!token) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000); // 5 s safety net

    fetch(`${API}/api/me`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          // Token rejected by server — clear it
          localStorage.removeItem("token");
          setIsLoggedIn(false);
        }
      })
      .catch(() => {
        // Network error or timeout — keep the user logged in
        // (optimistic: don't punish them for a slow server)
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  // No loading gate — renders immediately using localStorage state.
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

              {/* Auth-guarded cart route */}
              <Route
                path="/cart"
                element={isLoggedIn ? <CartPage /> : <Navigate to="/signup" replace />}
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