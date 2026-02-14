import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { shoes} from "@/data/shoes";
import type { Shoe } from "@/types/typeShoes";
import ShoeSelector from "./ShoeSelector";
import { useCart } from "@/context/CartContext";
import SearchModal from "./SearchModal";
import CartSidebar from "./CartSidebar";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png"
const HeroSection = () => {
  const [activeShoe, setActiveShoe] = useState<Shoe>(shoes[0]);
  const [searchOpen, setSearchOpen] = useState(false);
  const { addToCart, setIsOpen, totalItems } = useCart();

  return (
    <>
      <section
        className="relative min-h-screen flex items-center overflow-hidden hero-bg-transition"
        style={{ backgroundColor: activeShoe.bgColor }}
      >
        <div className="absolute inset-0 flex items-start justify-center pt-20 pointer-events-none select-none overflow-hidden">
          <h1
            className="text-[18vw] font-bold uppercase leading-none tracking-normal opacity-[0.06]"
            style={{ fontFamily: "var(--font-display)", color: "white" }}
          >
            NIKE
          </h1>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent z-10"></div>

        <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-16 py-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Nike Logo" className="w-16 h-12 invert brightness-0" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <Link to="/products" className="hover:text-foreground transition-colors">New Releases</Link>
            <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-4 text-foreground/80">
            <button onClick={() => setSearchOpen(true)} className="hover:text-foreground transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button onClick={() => setIsOpen(true)} className="hover:text-foreground transition-colors relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </nav>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[80vh]">
            {/* Left - Text content */}
            <div className="flex flex-col gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShoe.id + "-text"}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-2" style={{ color: activeShoe.accentColor }}>
                    {activeShoe.subtitle}
                  </p>
                  <h2 className="text-6xl md:text-8xl font-bold uppercase leading-[0.9] tracking-tight text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                    {activeShoe.name}
                  </h2>
                  <p className="text-muted-foreground mt-4 max-w-sm text-base leading-relaxed">
                    Experience unmatched comfort and iconic style. Designed for those who move with purpose.
                  </p>
                  <div className="flex items-center gap-6 mt-8">
                    <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-display)", color: activeShoe.accentColor }}>
                      {activeShoe.price}
                    </span>
                    <button
                      onClick={() => addToCart(activeShoe)}
                      className="px-8 py-3 rounded-full font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
                      style={{ backgroundColor: activeShoe.accentColor, color: "white" }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Select Colorway</p>
                <ShoeSelector shoes={shoes} activeId={activeShoe.id} onSelect={setActiveShoe} />
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeShoe.id}
                  src={activeShoe.image}
                  alt={activeShoe.name}
                  className="w-full max-w-lg shoe-glow"
                  style={{ mixBlendMode: "multiply" }}
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                />
              </AnimatePresence>
              <div className="absolute w-[80%] aspect-square rounded-full opacity-10 blur-3xl -z-10" style={{ backgroundColor: activeShoe.accentColor }} />
            </div>
          </div>
        </div>
      </section>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartSidebar />
    </>
  );
};

export default HeroSection;
