import type { CartContextType, CartItem } from "@/types/typeCart";
import type { Shoe } from "@/types/typeShoes";
import { createContext, useContext, useState, type ReactNode } from "react";



const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (shoe: Shoe, size = "10") => {
    setItems((prev) => {
      const existing = prev.find((i) => i.shoe.id === shoe.id);
      if (existing) {
        return prev.map((i) =>
          i.shoe.id === shoe.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { shoe, quantity: 1, size }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (shoeId: string) => {
    setItems((prev) => prev.filter((i) => i.shoe.id !== shoeId));
  };

  const updateQuantity = (shoeId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(shoeId);
    setItems((prev) =>
      prev.map((i) => (i.shoe.id === shoeId ? { ...i, quantity } : i))
    );
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => {
    const price = parseFloat(i.shoe.price.replace("$", ""));
    return sum + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, isOpen, setIsOpen, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
