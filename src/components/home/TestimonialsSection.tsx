import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    location: "Mumbai, Maharashtra",
    text: "BAISAA Fashion has transformed our retail business. The quality of their jeans collection is unmatched, and the factory-direct pricing gives us excellent margins.",
  },
  {
    name: "Vikram Patel",
    location: "Ahmedabad, Gujarat",
    text: "Reliable deliveries, premium fabrics, and a dedicated support team. We've been partnering with BAISAA for 3 years and it's been our best wholesale decision.",
  },
  {
    name: "Sunil Kumar",
    location: "Delhi NCR",
    text: "The latest trend collections arrive on time every season. Our customers love the fit and finish. BAISAA is a true growth partner for retailers.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 max-[374px]:py-16 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-[374px]:mb-10"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Testimonials</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3">
            What Our Partners Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-background p-8 border border-border"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-body italic">
                "{t.text}"
              </p>
              <div>
                <div className="font-heading text-lg font-semibold text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground tracking-wider">{t.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
