import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import productJeans from "@/assets/product-jeans.jpg";
import productShirts from "@/assets/product-shirts.jpg";
import productTshirts from "@/assets/product-tshirts.jpg";
import productTrackpants from "@/assets/product-trackpants.jpg";
import productFormal from "@/assets/product-formal.jpg";
import productShorts from "@/assets/product-shorts.jpg";

const products = [
  { name: "Jeans", moq: "50 pcs", image: productJeans },
  { name: "Shirts", moq: "40 pcs", image: productShirts },
  { name: "T-Shirts", moq: "60 pcs", image: productTshirts },
  { name: "Track Pants", moq: "40 pcs", image: productTrackpants },
  { name: "Formal Pants", moq: "50 pcs", image: productFormal },
  { name: "Shorts", moq: "30 pcs", image: productShorts },
];

const WholesalePricing = () => {
  const handleRequestPrice = (product: string) => {
    toast.success(`Price request for ${product} received! Our team will contact you shortly.`);
  };

  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--gold)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold text-xs tracking-[0.4em] uppercase font-body font-medium mb-4 border border-gold/30 px-4 py-2">
            For Retailers Only
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mt-4">
            Wholesale Collections
          </h2>
          <p className="text-primary-foreground/60 mt-4 text-lg max-w-xl mx-auto font-body">
            Built for Retail Businesses — Factory direct pricing with transparent MOQ
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-primary-foreground/5 border border-primary-foreground/10 rounded-sm overflow-hidden hover:border-gold/40 transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={`Wholesale ${product.name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading text-2xl font-semibold text-primary-foreground">
                    {product.name}
                  </h3>
                  <span className="text-gold text-xs tracking-[0.2em] uppercase font-body font-medium bg-gold/10 px-3 py-1 rounded-sm">
                    MOQ: {product.moq}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-primary-foreground/50 font-body text-sm">
                    Price on Request
                  </span>
                  <span className="text-gold/70 font-body text-xs">
                    Bulk discounts available
                  </span>
                </div>
                <Button
                  variant="gold-outline"
                  className="w-full"
                  onClick={() => handleRequestPrice(product.name)}
                >
                  Request Wholesale Price
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Retailer Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-primary-foreground/10 pt-16"
        >
          {[
            { number: "500+", label: "Retail Stores" },
            { number: "25+", label: "Cities Served" },
            { number: "50,000+", label: "Pieces Monthly" },
            { number: "10+", label: "Years Experience" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-gold mb-2">
                {stat.number}
              </div>
              <div className="text-primary-foreground/50 font-body text-sm tracking-wider uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WholesalePricing;
