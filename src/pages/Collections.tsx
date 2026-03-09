import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import productJeans from "@/assets/product-jeans.jpg";
import productShirts from "@/assets/product-shirts.jpg";
import productFormal from "@/assets/product-formal.jpg";
import productTshirts from "@/assets/product-tshirts.jpg";
import productTrackpants from "@/assets/product-trackpants.jpg";
import productShorts from "@/assets/product-shorts.jpg";

const products = [
  { name: "Jeans", image: productJeans, desc: "Premium denim in multiple washes, fits and sizes. Stretch and non-stretch options available.", moq: "100 pcs" },
  { name: "Shirts", image: productShirts, desc: "Formal and casual shirts in cotton, linen, and blended fabrics. Full and half sleeves.", moq: "100 pcs" },
  { name: "Formal Pants", image: productFormal, desc: "Office-ready trousers in classic and slim fits. Wrinkle-resistant fabrics available.", moq: "100 pcs" },
  { name: "T-Shirts", image: productTshirts, desc: "Round neck, polo, and V-neck options. Premium cotton and polyblend materials.", moq: "150 pcs" },
  { name: "Track Pants", image: productTrackpants, desc: "Comfortable athleisure wear with modern cuts. Ideal for the growing casual market.", moq: "150 pcs" },
  { name: "Shorts", image: productShorts, desc: "Casual and bermuda shorts for the summer season. Multiple fabric options.", moq: "150 pcs" },
];

const Collections = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-24 bg-charcoal">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto">
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Wholesale Catalog</span>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground mt-3 mb-6">
                Our <span className="text-gold">Collections</span>
              </h1>
              <p className="text-primary-foreground/60 text-lg font-body">
                Premium men's garments available for wholesale. All products manufactured in our own facility.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="border border-border group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-2xl font-bold text-foreground">{p.name}</h3>
                    <p className="text-muted-foreground text-sm mt-2 font-body leading-relaxed">{p.desc}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs tracking-wider text-gold uppercase">MOQ: {p.moq}</span>
                      <Button variant="gold-outline" size="sm" asChild>
                        <Link to="/wholesale">Inquire</Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Collections;
