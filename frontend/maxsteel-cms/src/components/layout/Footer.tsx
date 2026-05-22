import { Link } from "react-router-dom";
import { ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-8 h-8" />
              <span className="text-2xl font-bold">MAXSTEEL</span>
            </Link>

            <p className="text-white/50 text-sm mb-8">
              Precision engineered solutions for healthcare, hospitality, and institutional sectors.
            </p>

            <div className="flex gap-4">
              {[FaFacebook, FaTwitter, FaLinkedin, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/10 flex items-center justify-center"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/industries">Industries</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6">Contact</h4>
            <p>tech@maxsteel.com</p>
            <p>+91 9001234567</p>
          </div>

        </div>
      </div>
    </footer>
  );
};