import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-charcoal">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">About Us</span>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground mt-3 mb-6">
                Crafting Premium
                <br />
                <span className="text-gold">Men's Fashion</span>
              </h1>
              <p className="text-primary-foreground/60 text-lg leading-relaxed font-body">
                BAISAA Fashion is a leading men's garments manufacturer and wholesale supplier based in India. 
                We specialize in crafting high-quality fashion pieces that combine contemporary style with 
                exceptional craftsmanship.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Our Story</span>
                <h2 className="font-heading text-4xl font-bold text-foreground mt-3 mb-6">
                  From Manufacturing Floor to Your Store
                </h2>
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                  <p>
                    Founded with a vision to bridge the gap between premium manufacturing and retail excellence, 
                    BAISAA Fashion has grown to become one of India's trusted wholesale fashion partners.
                  </p>
                  <p>
                    Our state-of-the-art manufacturing facility produces garments that meet international quality 
                    standards while maintaining competitive pricing that helps our retail partners thrive.
                  </p>
                  <p>
                    With 500+ retail partners across India, we understand the evolving needs of the modern 
                    retailer and continuously innovate our collections to stay ahead of market trends.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { number: "500+", label: "Retail Partners" },
                  { number: "10,000+", label: "Products Manufactured Monthly" },
                  { number: "28+", label: "States Served" },
                ].map((stat) => (
                  <div key={stat.label} className="border border-border p-6 flex items-center gap-6">
                    <span className="font-heading text-4xl font-bold text-gold">{stat.number}</span>
                    <span className="text-muted-foreground text-sm tracking-wider uppercase">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-cream">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="font-heading text-4xl font-bold text-foreground">Our Values</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Quality First", desc: "Every garment is crafted with premium fabrics and undergoes strict quality control." },
                { title: "Partner Growth", desc: "We invest in the success of our retail partners with competitive pricing and support." },
                { title: "Innovation", desc: "Continuous R&D to bring trending designs and sustainable manufacturing practices." },
              ].map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background p-8 border border-border text-center"
                >
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">{v.title}</h3>
                  <p className="text-muted-foreground text-sm font-body">{v.desc}</p>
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

export default About;
