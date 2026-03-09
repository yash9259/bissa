import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

const benefits = [
  "Factory direct wholesale pricing",
  "Minimum order quantities from 100 pcs",
  "Dedicated account manager",
  "Seasonal trend updates & samples",
  "Pan India delivery network",
  "Flexible payment terms",
];

const Partner = () => {
  const [form, setForm] = useState({ name: "", business: "", email: "", phone: "", city: "", state: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted! Our team will contact you within 24 hours.");
    setForm({ name: "", business: "", email: "", phone: "", city: "", state: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-24 bg-charcoal">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto">
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Partnership</span>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground mt-3 mb-6">
                Become a <span className="text-gold">Partner</span>
              </h1>
              <p className="text-primary-foreground/60 text-lg font-body">
                Join our growing network of successful retailers across India.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Benefits */}
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="font-heading text-3xl font-bold text-foreground mb-8">Partner Benefits</h2>
                <ul className="space-y-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                      <span className="text-muted-foreground font-body">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Form */}
              <motion.form
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Apply Now</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-card h-12" />
                  <Input placeholder="Business Name *" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} required className="bg-card h-12" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-card h-12" />
                  <Input placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="bg-card h-12" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="bg-card h-12" />
                  <Input placeholder="State *" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} required className="bg-card h-12" />
                </div>
                <Textarea placeholder="Tell us about your retail business..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-card min-h-[120px]" />
                <Button variant="gold" size="lg" className="w-full py-6">Submit Partnership Application</Button>
              </motion.form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partner;
