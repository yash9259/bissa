import { motion } from "framer-motion";
import { Shield, Truck, IndianRupee, Gem, Handshake } from "lucide-react";

const benefits = [
  { icon: IndianRupee, title: "Factory Direct Pricing", desc: "Eliminate middlemen and maximize your profit margins with direct manufacturer pricing." },
  { icon: Shield, title: "Reliable Inventory Supply", desc: "Stable stock planning and repeat-ready production to support regular wholesale orders." },
  { icon: Gem, title: "Premium Quality Fabric", desc: "Durable fabrics and finish standards tailored for high-retention retail sell-through." },
  { icon: Truck, title: "Fast Dispatch Across India", desc: "Streamlined operations and logistics for dependable dispatch timelines nationwide." },
  { icon: Handshake, title: "Trusted by Retailers", desc: "Chosen by partners across India for consistency, value, and long-term support." },
];

const WhyChooseSection = () => {
  return (
    <section className="py-24 max-[374px]:py-16 bg-charcoal">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-[374px]:mb-10"
        >
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Why Retailers Choose Us</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mt-3">
            The BAISAA Advantage
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-[374px]:gap-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="border border-gold/15 p-8 hover:border-gold/40 transition-colors group"
            >
              <b.icon className="w-8 h-8 text-gold mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-xl font-semibold text-primary-foreground mb-2">{b.title}</h3>
              <p className="text-primary-foreground/50 text-sm leading-relaxed font-body">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
