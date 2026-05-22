import { useMemo, useState } from "react";
import { Filter, Search, CheckCircle2 } from "lucide-react";
import { cn } from "../lib/utils";
import { useProducts } from "../components/products/useProducts";
import ProductsCards from "../components/products/ProductsCards";


const categories = ["All", "Healthcare", "Institutional", "Hospitality", "Commercial"];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { products, loading, error } = useProducts();

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <div className="bg-surface min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary pt-32 pb-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary-container/5 skew-x-[15deg] translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="stamped-tag mb-6 inline-block">Product Catalog 2024</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 italic">INDUSTRIAL <br /> SOLUTIONS</h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-light">
            Browse our range of precision-welded structural steel furniture and infrastructure. 
            All items are modular, stress-tested, and built for high-traffic environments.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Filters and Search Bar */}
        <div className="bg-white shadow-2xl p-4 flex flex-col md:flex-row gap-6 items-center industrial-border">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by product name or specifications..."
              className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-0 focus:ring-2 focus:ring-secondary-container outline-none font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            <Filter className="text-outline w-5 h-5 mr-2 shrink-0 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-3 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all",
                  activeCategory === cat 
                    ? "bg-primary text-white" 
                    : "bg-surface-container-high text-outline hover:bg-secondary-container/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mt-12 mb-8 flex justify-between items-end">
          <div>
            <span className="text-[10px] font-mono text-outline uppercase tracking-[0.2em] mb-1 block">Results</span>
            <p className="text-2xl font-black">{filteredProducts.length} <span className="text-outline-variant font-light">Inventory Items</span></p>
          </div>
          <div className="text-right hidden sm:block">
             <span className="text-[10px] font-mono text-outline uppercase tracking-[0.2em] mb-1 block">Standards</span>
             <p className="text-sm font-bold flex items-center gap-2">ISO 9001:2015 Compliant <CheckCircle2 size={16} className="text-secondary" /></p>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-24 text-center text-outline">Loading products...</div>
        ) : error ? (
          <div className="py-24 text-center text-red-500">{error}</div>
        ) : (
          <ProductsCards products={filteredProducts} />
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-4xl font-black text-outline-variant italic mb-4 uppercase">No Blueprint Matches</p>
            <p className="text-outline">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

      {/* Bulk Order Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40">
        <div className="bg-primary text-white p-12 md:p-20 relative overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 translate-x-16 -translate-y-16 rotate-45" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic mb-8">CUSTOM <br />FABRICATION</h2>
            <p className="text-white/50 text-lg mb-10 leading-relaxed">
              Need specific dimensions or unique load requirements? Our engineering team specialized 
              in custom CAD architectural steel furniture for institutional projects.
            </p>
            <button className="bg-secondary-container text-primary px-10 py-4 font-bold text-sm tracking-[0.2em] hover:bg-white transition-all">
              TECHNICAL CONSULTATION
            </button>
          </div>

          <div className="grid grid-cols-2 gap-px bg-white/10 p-px">
            {[
              { label: "Lead Time", value: "4-6 Weeks" },
              { label: "MOQ", value: "50 Units" },
              { label: "Warranty", value: "5 Years" },
              { label: "Standards", value: "ASTM-A36" },
            ].map((item, i) => (
              <div key={i} className="bg-primary/50 p-6 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-secondary-container italic mb-1">{item.value}</span>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
