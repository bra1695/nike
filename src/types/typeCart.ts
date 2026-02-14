import type { Shoe } from "./typeShoes";

 interface CartItem {
  shoe: Shoe;
  quantity: number;
  size: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (shoe: Shoe, size?: string) => void;
  removeFromCart: (shoeId: string) => void;
  updateQuantity: (shoeId: string, quantity: number) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  totalItems: number;
  totalPrice: number;
}

export type { CartItem, CartContextType };
