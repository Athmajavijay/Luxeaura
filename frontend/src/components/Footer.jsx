import { Store, Facebook, Twitter, Instagram, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tighter">
              <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
                <Sparkles size={20} fill="currentColor" />
              </div>
              <span className="text-white">
                LUXE<span className="text-indigo-500">AURA</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Elevating your style with curated fashion essentials. 
              Quality, comfort, and aesthetics in every piece.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-100 font-bold mb-6">Shop</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">New Arrivals</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Best Sellers</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Accessories</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-slate-100 font-bold mb-6">Support</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Order Status</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">FAQ</Link></li>
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-slate-100 font-bold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                <span>123 Fashion Ave, Design District<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-indigo-500 shrink-0" />
                <span>support@mernshop.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} LuxeAura. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link to="/" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
