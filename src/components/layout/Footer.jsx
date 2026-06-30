import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold mb-3 tracking-tight">ShopEase</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Discover quality products at great prices. Shop with confidence and style.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <FaFacebook size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition"
              >
                <FaTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">Shop</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop?sort=latest" className="text-slate-400 hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?sort=best-sellers" className="text-slate-400 hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link to="/shop?sale=true" className="text-slate-400 hover:text-white transition-colors">Sale</Link></li>
              <li><Link to="/categories" className="text-slate-400 hover:text-white transition-colors">Categories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="text-slate-400 hover:text-white transition-colors">Shipping</Link></li>
              <li><Link to="/returns" className="text-slate-400 hover:text-white transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-300 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-slate-500 shrink-0" />
                <a href="mailto:support@shopease.com" className="hover:text-white transition-colors">support@shopease.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-slate-500 shrink-0" />
                <a href="tel:+85512345678" className="hover:text-white transition-colors">+855 12 345 678</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-slate-500 shrink-0" />
                Phnom Penh, Cambodia
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;