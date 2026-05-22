import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Product } from "../../api/client";

export default function ProductsCards({
  products,
}: {
  products: Product[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <AnimatePresence mode="popLayout">
        {products.map((product, idx) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            key={product.id}
            className="group bg-white flex flex-col industrial-border overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-primary/90 text-white px-2 py-1 text-[8px] font-mono uppercase tracking-widest backdrop-blur-sm">
                  {product.category}
                </span>
              </div>
            </div>

            <div className="p-8 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold font-headline leading-tight group-hover:text-secondary-container transition-colors">
                  {product.name}
                </h3>
              </div>

              <p className="text-outline text-sm leading-relaxed mb-6 flex-grow">
                {product.description}
              </p>

              <div className="space-y-2 mb-8">
                {product.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[10px] font-mono text-outline uppercase tracking-wider"
                  >
                    <div className="w-1 h-1 bg-secondary-container rounded-full" />
                    {spec}
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-outline-variant/30 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-outline-variant uppercase">
                    Starting From
                  </span>
                  <span className="font-bold text-lg tracking-tighter">
                    Request Quote
                  </span>
                </div>
                <button className="bg-primary text-white p-3 hover:bg-secondary-container hover:text-primary transition-all">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

