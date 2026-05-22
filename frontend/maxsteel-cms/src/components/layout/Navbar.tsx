import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { cn } from "../../lib/utils";
import { navLinks } from "../../constants";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-secondary-container flex items-center justify-center rounded-none transform group-hover:rotate-90 transition-transform duration-500">
              <ShieldCheck className="text-primary w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-headline font-extrabold tracking-tighter leading-none">MAXSTEEL</span>
              <span className="text-[10px] font-mono tracking-widest text-secondary-container">INDUSTRIAL PRECISION</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-all hover:text-secondary-container",
                  location.pathname === link.href ? "text-secondary-container" : "text-white/70"
                )}
              >
                {link.name}
              </Link>
            ))}

            <a
              href="http://localhost:3000/cms/login"
              className="text-sm font-medium transition-all hover:text-secondary-container text-white/70 hover:text-white"
            >
              admin
            </a>
            <button className="bg-secondary-container text-primary px-6 py-2 text-sm font-bold skew-x-[-12deg] hover:bg-white transition-colors duration-300">
              <span className="inline-block skew-x-[12deg]">ENQUIRE NOW</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-xl font-bold transition-all",
                    location.pathname === link.href ? "text-secondary-container pl-4 border-l-4 border-secondary-container" : "text-white/70"
                  )}
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="http://localhost:3000/cms/login"
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold transition-all text-white/70 hover:text-secondary-container"
              >
                admin
              </a>

              <button className="bg-secondary-container text-primary w-full py-4 font-bold text-lg">
                ENQUIRE NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
