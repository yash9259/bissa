import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-24 max-[374px]:py-16 bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold rounded-full blur-[120px]" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Ready to Grow?</span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mt-4 mb-6">
            Ready to Grow Your Clothing Business?
          </h2>
          <p className="text-primary-foreground/60 text-lg mb-10 font-body max-w-xl mx-auto">
            Partner with BAISAA Fashion today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="h-auto min-h-12 rounded-none px-10 py-4 text-[12px] tracking-[0.18em]" asChild>
              <Link to="/partner">Become a Partner</Link>
            </Button>
            <Button variant="gold-outline" size="lg" className="h-auto min-h-12 rounded-none px-10 py-4 text-[12px] tracking-[0.16em]" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
