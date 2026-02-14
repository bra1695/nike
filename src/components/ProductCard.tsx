import { motion } from "framer-motion";
import type { Shoe } from "@/types/typeShoes";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  shoe: Shoe;
  index: number;
  onAddToCart: (shoe: Shoe) => void;
}

export default function ProductCard({ shoe, index, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      className="group h-full flex flex-col rounded-3xl overflow-hidden bg-gradient-to-br from-white to-gray-50 border border-gray-200/50 shadow-sm"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      <div 
        className="relative aspect-square overflow-hidden flex items-center justify-center"
        style={{ 
          background: `linear-gradient(135deg, ${shoe.bgColor} 0%, ${shoe.bgColor}dd 100%)`,
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 right-2 w-32 h-32 rounded-full blur-3xl" style={{ backgroundColor: shoe.accentColor }}></div>
        </div>
        <motion.img 
          src={shoe.image} 
          alt={shoe.name} 
          className="relative z-10 w-4/5 h-4/5 object-contain"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ duration: 0.4 }}
        />
      </div>
      <div className="flex-1 flex flex-col p-6 space-y-4">
        <div className="flex items-center gap-2">
          <div 
            className="h-1 w-6 rounded-full" 
            style={{ backgroundColor: shoe.accentColor }}
          ></div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            {shoe.subtitle}
          </p>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-black uppercase tracking-tight leading-tight mb-1" style={{ color: "#1a1a1a" }}>
            {shoe.name}
          </h3>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-gray-200/60">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Price</span>
            <span className="text-2xl font-black" style={{ color: shoe.accentColor }}>
              {shoe.price}
            </span>
          </div>
          
          <motion.button
            onClick={() => onAddToCart(shoe)}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider text-white transition-all shadow-lg hover:shadow-xl"
            style={{ backgroundColor: shoe.accentColor }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
