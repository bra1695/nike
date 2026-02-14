import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const CartSidebar = () => {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.aside
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-foreground" />
                <h2 className="text-lg font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <ShoppingBag className="w-12 h-12 mb-4 opacity-30" />
                  <p className="text-sm">Your cart is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.shoe.id} className="flex gap-4 p-3 rounded-xl bg-secondary/50">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center">
                      <img src={item.shoe.image} alt={item.shoe.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">{item.shoe.name}</h3>
                      <p className="text-xs text-muted-foreground">{item.shoe.subtitle} · Size {item.size}</p>
                      <p className="text-sm font-semibold mt-1" style={{ color: item.shoe.accentColor }}>{item.shoe.price}</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <button onClick={() => updateQuantity(item.shoe.id, item.quantity + 1)} className="w-7 h-7 rounded-md bg-accent flex items-center justify-center hover:bg-accent/80 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.shoe.id, item.quantity - 1)} className="w-7 h-7 rounded-md bg-accent flex items-center justify-center hover:bg-accent/80 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-border space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>${totalPrice.toFixed(2)}</span>
                </div>
                <button className="w-full py-3 bg-foreground text-background rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity">
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
