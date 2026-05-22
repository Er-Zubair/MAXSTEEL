import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "../../api/client";

export default function ProductsGrid({
  products,
}: {
  products: Product[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-outline-variant/30 industrial-border">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-6 group transition-all hover:bg-surface-container"
        >
          <div className="aspect-[4/3] overflow-hidden mb-6 relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute top-4 right-4 h-6 w-6 border-t border-r border-primary/20 group-hover:border-secondary-container" />
            <div className="absolute bottom-4 left-4 h-6 w-6 border-b border-l border-primary/20 group-hover:border-secondary-container" />
          </div>
          <span className="text-[10px] font-mono text-outline mb-2 block uppercase">
            {product.category}
          </span>
          <h3 className="font-bold text-lg leading-tight mb-4 group-hover:text-secondary-container transition-colors">
            {product.name}
          </h3>
          <Link
            to="/products"
            className="text-xs font-mono font-bold uppercase flex items-center gap-2 group-hover:translate-x-2 transition-transform"
          >
            Details <ArrowRight size={14} className="text-secondary-container" />
          </Link>
        </div>
      ))}
    </div>
  );
}

