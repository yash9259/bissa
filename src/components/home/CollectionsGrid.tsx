import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import productJeans from "@/assets/product-jeans.jpg";
import productShirts from "@/assets/product-shirts.jpg";
import productFormal from "@/assets/product-formal.jpg";
import productTshirts from "@/assets/product-tshirts.jpg";
import productTrackpants from "@/assets/product-trackpants.jpg";
import productShorts from "@/assets/product-shorts.jpg";

const collections = [
  { name: "Jeans", image: productJeans, moq: "MOQ: 40-60 pieces" },
  { name: "Shirts", image: productShirts, moq: "MOQ: 40-60 pieces" },
  { name: "Formal Pants", image: productFormal, moq: "MOQ: 40-60 pieces" },
  { name: "T-Shirts", image: productTshirts, moq: "MOQ: 40-60 pieces" },
  { name: "Track Pants", image: productTrackpants, moq: "MOQ: 40-60 pieces" },
  { name: "Shorts", image: productShorts, moq: "MOQ: 40-60 pieces" },
];

const CollectionsGrid = () => {
  return (
    <section className="py-24 max-[374px]:py-16 bg-[linear-gradient(180deg,#f7f1e5_0%,hsl(var(--background))_42%,hsl(var(--background))_100%)]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-[374px]:mb-10"
        >
          <span className="text-gold text-xs tracking-[0.35em] uppercase font-body">B2B Categories</span>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mt-3">
            Our Wholesale Collections
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Discover high-demand product categories designed for retailers and bulk buyers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-[374px]:gap-5">
          {collections.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.55 }}
              className="group"
            >
              <div className="overflow-hidden border border-black/10 bg-white shadow-[0_16px_36px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_48px_rgba(0,0,0,0.14)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-[center_16%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-90" />
                </div>

                <div className="p-6 bg-[linear-gradient(180deg,#fffaf0_0%,#ffffff_100%)]">
                  <h3 className="font-heading text-3xl font-semibold text-[hsl(var(--charcoal))]">{item.name}</h3>
                  <p className="mt-2 text-sm tracking-[0.08em] uppercase text-black/55">{item.moq}</p>
                  <Button
                    variant="gold-outline"
                    size="sm"
                    className="mt-5 h-10 w-full rounded-none text-[11px] tracking-[0.12em]"
                    asChild
                  >
                    <Link to="/wholesale">Request Wholesale Price</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsGrid;
