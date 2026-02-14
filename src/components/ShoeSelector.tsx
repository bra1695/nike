import type { Shoe } from "@/types/typeShoes";
import { motion } from "framer-motion";

interface ShoeSelectorProps {
  shoes: Shoe[];
  activeId: string;
  onSelect: (shoe: Shoe) => void;
}

const ShoeSelector = ({ shoes, activeId, onSelect }: ShoeSelectorProps) => {
  return (
    <div className="flex gap-4 items-center">
      {shoes.map((shoe) => (
        <motion.button
          key={shoe.id}
          onClick={() => onSelect(shoe)}
          className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-secondary/50 backdrop-blur-sm p-1.5 transition-all duration-300"
          style={{
            border: activeId === shoe.id ? `2px solid ${shoe.thumbnailBorder}` : "2px solid transparent",
            boxShadow: activeId === shoe.id ? `0 0 20px ${shoe.thumbnailBorder}40` : "none",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src={shoe.image}
            alt={shoe.name}
            className="w-full h-full object-contain"
          />
        </motion.button>
      ))}
    </div>
  );
};

export default ShoeSelector;
