import { motion } from "framer-motion";

const stats = [
  { number: "500+", label: "Retail Partners" },
  { number: "30+", label: "Cities Served" },
  { number: "50,000+", label: "Pieces Delivered Monthly" },
  { number: "10+", label: "Years Manufacturing Experience" },
];

const TrustSection = () => {
  return (
    <section className="py-24 max-[374px]:py-16 bg-[linear-gradient(180deg,#f5e9d6_0%,#efe0c8_100%)] border-y border-black/10">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 max-[374px]:mb-9"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[hsl(var(--charcoal))]">
            Trusted by Retailers Across India
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center border border-black/10 bg-white/45 px-5 py-9"
            >
              <div className="mx-auto mb-4 h-px w-8 bg-[hsl(var(--gold))]" />
              <div className="font-heading text-4xl md:text-5xl font-semibold text-[hsl(var(--charcoal))] mb-2">
                {stat.number}
              </div>
              <div className="text-xs tracking-[0.15em] uppercase text-black/65 font-body">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
