import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { shoes } from "@/data/shoes";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

const Products = () => {
  const { addToCart } = useCart();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="flex items-center gap-4 px-8 md:px-16 py-6 border-b border-border">
        <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>
      </nav>

      <div className="max-w-7xl mx-auto px-8 md:px-16 py-16">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight mb-12" style={{ fontFamily: "var(--font-display)" }}>
          All Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {shoes.map((shoe, i) => (
            <ProductCard key={shoe.id} shoe={shoe} index={i} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Products;
