import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", mobileLabel: "Home", path: "/" },
  { label: "About Us", mobileLabel: "About", path: "/about" },
  { label: "Products", mobileLabel: "Products", path: "/collections" },
  { label: "Wholesale Inquiry", mobileLabel: "Wholesale", path: "/wholesale" },
  { label: "Become Partner", mobileLabel: "Partner", path: "/partner" },
  { label: "Contact Page", mobileLabel: "Contact", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-heading text-2xl md:text-3xl font-bold tracking-[0.15em] text-gold">
              BAISAA
            </span>
            <span className="font-heading text-lg md:text-xl tracking-[0.3em] text-primary-foreground/80 uppercase">
              Fashion
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-[0.2em] uppercase font-body font-medium transition-colors hover:text-gold ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-primary-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button variant="gold" size="sm" asChild>
              <Link to="/partner">Become Partner</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-primary-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-charcoal border-t border-gold/20"
          >
            <nav className="flex flex-col py-4 px-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-4 text-sm tracking-[0.15em] uppercase font-body transition-colors ${
                    location.pathname === link.path
                      ? "text-gold"
                      : "text-primary-foreground/70 hover:text-gold"
                  }`}
                >
                  {link.mobileLabel}
                </Link>
              ))}
              <div className="pt-3 px-4">
                <Button variant="gold" className="w-full" asChild>
                  <Link to="/partner" onClick={() => setMobileOpen(false)}>
                    Become Partner
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
