import { motion } from "motion/react";
import { ArrowRight, Drill, Ruler, Shield, Factory, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { industries } from "../constants";
import FeaturedProductsSection from "./FeaturedProductsSection";





const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-primary flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2000" 
            alt="Steel Manufacturing" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-12 bg-secondary-container" />
              <span className="text-secondary-container font-mono text-sm tracking-[0.3em] uppercase">Built for Performance</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8">
              PRECISION <br />
              <span className="text-secondary-container">STEEL</span> SYSTEMS
            </h1>
            <p className="text-xl text-white/60 mb-10 leading-relaxed font-light">
              Premium industrial-grade structural steel solutions and aerospace-grade precision furniture for Healthcare, Education, and Hospitality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-secondary-container text-primary px-8 py-4 font-bold text-sm tracking-widest hover:bg-white transition-all transform hover:scale-105">
                VIEW PRODUCTS
              </Link>
              <Link to="/engineering" className="border border-white/20 text-white px-8 py-4 font-bold text-sm tracking-widest hover:bg-white/10 transition-all">
                ENGINEERING STANDARDS
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase vertical-text">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-secondary-container to-transparent" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-container py-20 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: "Annual Output", value: "12k Tons", sub: "Structural Steel" },
              { label: "Precision Rate", value: "99.98%", sub: "ISO Certified" },
              { label: "Project Count", value: "2,500+", sub: "Across 12 Countries" },
              { label: "Durability", value: "30 Years", sub: "Average Life Span" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <span className="text-4xl font-headline font-black text-primary mb-1">{stat.value}</span>
                <span className="text-xs font-mono uppercase tracking-tighter text-outline font-bold">{stat.label}</span>
                <span className="text-[10px] text-outline-variant uppercase">{stat.sub}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">CORE INDUSTRIES</h2>
              <p className="text-outline text-lg">We serve sectors where failure is not an option. Our infrastructure is built to survive the most demanding environments.</p>
            </div>
            <Link to="/industries" className="group flex items-center gap-2 text-primary font-bold tracking-widest text-sm hover:text-secondary-container transition-colors">
              VIEW SECTORS <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 overflow-hidden industrial-border">
            {industries.map((ind, i) => (
              <motion.div 
                key={i}
                whileHover={{ backgroundColor: "rgba(0, 227, 253, 0.05)" }}
                className="relative group p-10 border-b md:border-b-0 md:border-r last:border-r-0 border-outline-variant/30"
              >
                <div className="relative z-10">
                  <span className="text-[10px] font-mono text-outline mb-4 block uppercase tracking-widest">Industry 0{i+1}</span>
                  <h3 className="text-2xl font-bold mb-4">{ind.title}</h3>
                  <p className="text-outline text-sm leading-relaxed mb-8">{ind.description}</p>
                </div>
                <div className="h-48 overflow-hidden mb-8">
                  <img src={ind.image} alt={ind.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Excellence */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary-container/5 skew-x-[-20deg] translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 italic">ENGINEERED FOR <br /><span className="text-secondary-container">EXTREMES</span></h2>
              <p className="text-white/50 text-xl font-light mb-12">
                Every weld, every joint, and every surface is optimized for maximum structural integrity using aerospace-grade CAD simulation and robotic precision.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Drill, title: "Robotic Welding", desc: "Consistency across 10,000+ joints with 0% margin of error." },
                  { icon: Ruler, title: "Precision Cutting", desc: "Laser-cut components for perfect fit and modularity." },
                  { icon: Shield, title: "Stress Tested", desc: "Simulated load testing beyond industry standards." },
                  { icon: Factory, title: "Mass Production", desc: "Scale ready infrastructure for large institutional orders." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 flex items-center justify-center shrink-0">
                      <item.icon className="text-secondary-container w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">{item.title}</h4>
                      <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-white/5 industrial-border p-4 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1000" 
                  alt="Industrial Engineering" 
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute bottom-8 left-8 bg-secondary-container text-primary p-6 max-w-xs">
                  <Users className="w-8 h-8 mb-4" />
                  <p className="font-bold text-lg mb-2">Expert Team</p>
                  <p className="text-sm">Over 150 dedicated engineers and steel specialists.</p>
                </div>
              </div>
              {/* Technical details badge */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                 <div className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em] text-center">
                    MAXSTEEL PRECISION • QUALITY ASSURED • SINCE 1994 •
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="stamped-tag inline-block mb-4">Product Showcase</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">Institutional Standards</h2>
          </div>

          <FeaturedProductsSection />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary-container overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-primary mb-8 leading-[0.9]">READY FOR <br /><span className="text-white">PRECISION?</span></h2>
            <p className="text-primary/70 text-xl font-medium max-w-2xl mb-12 uppercase italic tracking-tight">
              Request a technical consultation or get a bulk quote for your facility today.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-primary text-white px-12 py-5 font-bold text-lg hover:bg-white hover:text-primary transition-all shadow-xl">
                GET A QUOTE
              </button>
              <button className="border-2 border-primary text-primary px-12 py-5 font-bold text-lg hover:bg-primary hover:text-white transition-all">
                DOWNLOAD CATALOG
              </button>
            </div>
          </div>
        </div>
        
        {/* Abstract pattern bg */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 border-l border-t border-primary" />
          <div className="absolute bottom-10 right-10 w-40 h-40 border-r border-b border-primary" />
          <div className="flex justify-around items-center h-full text-[20vw] font-black text-primary select-none whitespace-nowrap opacity-5 italic strike">
            PRECISION PRECISION PRECISION
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
