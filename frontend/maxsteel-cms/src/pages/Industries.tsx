import { motion } from "motion/react";
import { industries } from "../constants";
import { ArrowRight, Microscope, Building, Coffee, HardHat, ShieldCheck } from "lucide-react";

const IndustryIcons = [Building, Building, Building]; // Fallback

const Industries = () => {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <section className="bg-primary pt-32 pb-40 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=2000" 
            alt="Infrastructure" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="stamped-tag mb-8 inline-block">Industrial Sectors</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 italic">WHERE WE <br /> <span className="text-secondary-container">OPERATE</span></h1>
            <p className="text-white/50 text-xl leading-relaxed font-light">
              We don't just sell furniture; we provide structural backbone for institutions that power modern society.
              From sterile operating theaters to intense academic workshops.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Detail Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="space-y-12">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white industrial-border overflow-hidden grid grid-cols-1 lg:grid-cols-5"
            >
              <div className="lg:col-span-2 relative h-80 lg:h-auto">
                <img src={ind.image} alt={ind.title} className="w-full h-full object-cover grayscale" />
                <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-all duration-500" />
                <div className="absolute top-8 left-8 bg-primary text-white w-14 h-14 flex items-center justify-center font-black italic text-xl">
                  {i+1}
                </div>
              </div>
              
              <div className="lg:col-span-3 p-12 lg:p-20 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 uppercase italic text-primary">{ind.title}</h2>
                <p className="text-outline text-lg leading-relaxed mb-10">{ind.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  {[
                    "Heavy-duty construction",
                    "Modular configuration",
                    "ASTM-certified safety",
                    "Customized finish"
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <ShieldCheck className="text-secondary-container shrink-0" size={20} />
                      <span className="text-xs font-mono font-bold uppercase tracking-widest">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <button className="bg-primary text-white pb-4 pt-4 px-10 font-bold text-xs tracking-widest hover:bg-secondary-container hover:text-primary transition-all">
                    PROJECT SHOWCASE
                  </button>
                  <button className="border border-outline-variant text-outline px-10 py-4 font-bold text-xs tracking-widest hover:border-primary hover:text-primary transition-all flex items-center gap-2">
                    SECTOR STANDARDS <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Future Sectors */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
             <h3 className="text-3xl font-black italic uppercase tracking-tight">Expanded Capabilities</h3>
             <div className="w-24 h-1 bg-secondary-container mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Microscope, title: "Laboratory", items: ["Chemical Resistant", "Gas Integrated"] },
              { icon: Building, title: "Commercial", items: ["Office Systems", "Storage"] },
              { icon: Coffee, title: "Cafeteria", items: ["Heat Resistant", "Fixed Seating"] },
              { icon: HardHat, title: "Workshop", items: ["Shock Proof", "Heavy Load"] },
            ].map((sector, i) => (
              <div key={i} className="bg-white p-8 industrial-border text-center group cursor-default">
                <div className="w-16 h-16 bg-surface flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary-container transition-all">
                  <sector.icon className="text-primary group-hover:scale-125 transition-transform" />
                </div>
                <h4 className="font-bold text-lg mb-4 uppercase italic">{sector.title}</h4>
                <ul className="space-y-2">
                  {sector.items.map((item, idx) => (
                    <li key={idx} className="text-[10px] font-mono text-outline uppercase tracking-widest">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
