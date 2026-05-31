/* ==========================================
   CART CONTEXT
   Manages local cart state (add, remove, update, clear).
   Stock is deducted on the backend only at checkout.
   ========================================== */

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";


export interface CartItem {
  id:       number;
  name:     string;
  price:    number;
  quantity: number;
  image:    string;
  stock:    number; // max purchasable — enforced in addToCart
}

interface CartContextType {
  items:          CartItem[];
  addToCart:      (product: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart:      () => void;
  totalPrice:     number;
  totalItems:     number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (product: CartItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        // Don't exceed available stock
        const newQty = Math.min(existing.quantity + 1, product.stock);
        return prev.map(i => i.id === product.id ? { ...i, quantity: newQty } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) { removeFromCart(id); return; }
    setItems(prev =>
      prev.map(i => {
        if (i.id !== id) return i;
        return { ...i, quantity: Math.min(quantity, i.stock) };
      })
    );
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
};