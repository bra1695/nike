import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { shoes } from "@/data/shoes";
import { useCart } from "@/context/CartContext";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState("");
  const { addToCart } = useCart();

  const filtered = shoes.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-2xl mx-4 bg-card border border-border rounded-2xl overflow-hidden"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 p-5 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shoes..."
                className="flex-1 bg-transparent text-foreground text-lg outline-none placeholder:text-muted-foreground"
              />
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No shoes found</p>
              ) : (
                filtered.map((shoe) => (
                  <div
                    key={shoe.id}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer group"
                    onClick={() => {
                      addToCart(shoe);
                      onClose();
                    }}
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted/50 flex-shrink-0 flex items-center justify-center">
                      <img src={shoe.image} alt={shoe.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">{shoe.name}</h3>
                      <p className="text-xs text-muted-foreground">{shoe.subtitle}</p>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: shoe.accentColor }}>{shoe.price}</span>
                    <span className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">Add to cart</span>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
