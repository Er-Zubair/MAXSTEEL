import { motion } from "motion/react";
import { Ruler, Pencil, Drill, ShieldCheck, Cpu, Database, Settings, ArrowDownRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const performanceData = [
  { name: 'Load 100kg', precision: 99.9, fatigue: 0.1 },
  { name: 'Load 250kg', precision: 99.8, fatigue: 0.2 },
  { name: 'Load 500kg', precision: 99.5, fatigue: 0.4 },
  { name: 'Load 750kg', precision: 99.2, fatigue: 0.7 },
  { name: 'Load 1000kg', precision: 98.4, fatigue: 1.2 },
];

const Engineering = () => {
  return (
    <div className="bg-surface min-h-screen">
      {/* Engineering Hero */}
      <section className="bg-primary py-32 text-white relative overflow-hidden border-b-4 border-secondary-container">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-grow">
               <span className="text-[10px] font-mono text-secondary-container mb-4 block uppercase tracking-[0.5em]">Engineering Specification v4.0</span>
               <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic mb-8 leading-none">THE PHYSICS <br /> OF <span className="text-secondary-container">STRENGTH</span></h1>
               <p className="text-white/50 text-xl font-light max-w-xl leading-relaxed mb-12">
                 We utilize advanced metallurgy and laser-precision manufacturing to ensure every MaxSteel component exceeds global load-bearing standards by 200%.
               </p>
               <div className="flex gap-4">
                  <div className="p-4 bg-white/5 border border-white/10">
                    <p className="text-3xl font-black italic text-secondary-container">0.02mm</p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Tolerance Margin</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10">
                    <p className="text-3xl font-black italic text-secondary-container">1.5MT</p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Shear Strength</p>
                  </div>
               </div>
            </div>
            
            <div className="w-full md:w-[450px] shrink-0">
               <div className="bg-white/5 p-8 industrial-border backdrop-blur-md">
                 <h3 className="font-mono text-xs uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Structural Fatigue Analysis</h3>
                 <div className="h-64 w-full">
                   <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={performanceData}>
                       <defs>
                         <linearGradient id="colorPrecision" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#00e3fd" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#00e3fd" stopOpacity={0}/>
                         </linearGradient>
                       </defs>
                       <XAxis dataKey="name" hide />
                       <Tooltip 
                        contentStyle={{ backgroundColor: '#000101', border: '1px solid #c5c6ca', color: '#fff' }}
                        itemStyle={{ color: '#00e3fd' }}
                       />
                       <Area type="monotone" dataKey="precision" stroke="#00e3fd" fillOpacity={1} fill="url(#colorPrecision)" />
                     </AreaChart>
                   </ResponsiveContainer>
                 </div>
                 <div className="mt-6 flex justify-between items-center text-[10px] font-mono text-white/40 uppercase">
                    <span>Baseline: 100%</span>
                    <span>Confidence Interval: 99.2%</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Process */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
           <span className="stamped-tag mb-4 inline-block">Methodology</span>
           <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic">BLUEPRINT TO BONE</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-outline-variant/20 -translate-y-1/2 hidden md:block" />
          
          {[
            { 
              icon: Pencil, 
              title: "Digital Prototyping", 
              desc: "Every product begins in a 5D architectural space, simulated for seismic and static loads.",
              step: "01"
            },
            { 
              icon: Cpu, 
              title: "Robotic Execution", 
              desc: "Fully autonomous assembly lines ensure weld consistency that human hands cannot replicate.",
              step: "02"
            },
            { 
              icon: ShieldCheck, 
              title: "Rigorous Validation", 
              desc: "Destructive testing on batch samples ensures the metallurgy meets our 'Never-Snap' guarantee.",
              step: "03"
            },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-12 industrial-border relative z-10 text-center"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary text-white flex items-center justify-center font-black italic">
                {item.step}
              </div>
              <div className="w-16 h-16 bg-surface-container mx-auto mb-8 flex items-center justify-center group-hover:scale-110 transition-transform">
                <item.icon className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-6 uppercase italic tracking-tight">{item.title}</h3>
              <p className="text-outline leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Specifications */}
      <section className="py-24 bg-surface-container overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="industrial-border p-4 bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=1000" 
                    alt="Precision" 
                    className="w-full h-full object-cover grayscale" 
                  />
               </div>
               <div className="absolute -bottom-8 -right-8 bg-secondary-container p-8 border-4 border-primary">
                  <ArrowDownRight size={48} className="text-primary" />
               </div>
            </div>

            <div>
              <h2 className="text-5xl font-black italic tracking-tighter mb-10 leading-[0.9]">TECHNICAL <br /> CORE</h2>
              <div className="space-y-6">
                {[
                  { label: "Steel Type", value: "Prime CRCA (Cold Rolled Close Annealed)" },
                  { label: "Welding", value: "Fully Automated Pulse-MIG Technology" },
                  { label: "Surface Treatment", value: "7-Tank Anti-Corrosion Process + 60 micron Powder Coating" },
                  { label: "Standardization", value: "ISO 9001, BIFMA Certified Components" },
                  { label: "Load Testing", value: "Verified up to 5X Nominal Capacity" },
                ].map((spec, i) => (
                  <div key={i} className="flex flex-col border-b border-outline-variant/30 pb-4">
                    <span className="text-[10px] font-mono text-outline-variant uppercase tracking-widest mb-1">{spec.label}</span>
                    <span className="text-lg font-bold tracking-tight text-primary italic">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering CTA */}
      <section className="py-32 bg-primary text-white text-center flex flex-col items-center">
        <Database className="text-secondary-container w-16 h-16 mb-8 animate-pulse" />
        <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter mb-8 leading-none">BROWSE THE <br /> ARCHIVE</h2>
        <p className="text-white/40 text-xl max-w-2xl font-light mb-12">
          Access our whitepapers on structural steel durability and comparative studies on institutional furniture longevity.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="bg-white text-primary px-10 py-4 font-bold text-xs tracking-widest hover:bg-secondary-container transition-all">
            GO TO WHITEPAPERS
          </button>
          <button className="border border-white/20 text-white px-10 py-4 font-bold text-xs tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
            <Settings size={16} /> CAD SPECIFICATIONS
          </button>
        </div>
      </section>
    </div>
  );
};

export default Engineering;
