import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground/70 border-t border-gold/20">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold tracking-[0.15em] text-gold mb-4">
              BAISAA
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Premium men's garments manufacturer and wholesale supplier. 
              Crafting quality fashion for retailers across India since establishment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4 tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "About Us", path: "/about" },
                { label: "Products / Collections", path: "/collections" },
                { label: "Become a Partner", path: "/partner" },
                { label: "Wholesale Inquiry", path: "/wholesale" },
                { label: "Contact Page", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4 tracking-wider">Collections</h4>
            <ul className="space-y-2 text-sm">
              {["Jeans", "Shirts", "Formal Pants", "T-Shirts", "Track Pants", "Shorts"].map((item) => (
                <li key={item}>
                  <Link to="/collections" className="hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4 tracking-wider">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span>India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span>info@baisaafashion.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider">
          <p>© 2026 BAISAA FASHION. All rights reserved.</p>
          <p className="text-gold/60">Premium Men's Wholesale Fashion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
