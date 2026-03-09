import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

const Wholesale = () => {
  const [form, setForm] = useState({ name: "", business: "", email: "", phone: "", products: "", quantity: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Inquiry received! We'll send you a quote within 24 hours.");
    setForm({ name: "", business: "", email: "", phone: "", products: "", quantity: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-24 bg-charcoal">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto">
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Get a Quote</span>
              <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground mt-3 mb-6">
                Wholesale <span className="text-gold">Inquiry</span>
              </h1>
              <p className="text-primary-foreground/60 text-lg font-body">
                Tell us your requirements and receive competitive wholesale pricing within 24 hours.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8 max-w-2xl">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Contact Person *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="bg-card h-12" />
                <Input placeholder="Business Name *" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} required className="bg-card h-12" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="bg-card h-12" />
                <Input placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="bg-card h-12" />
              </div>
              <Input placeholder="Products Interested In (e.g., Jeans, Shirts) *" value={form.products} onChange={(e) => setForm({ ...form, products: e.target.value })} required className="bg-card h-12" />
              <Input placeholder="Estimated Quantity per Order *" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required className="bg-card h-12" />
              <Textarea placeholder="Additional requirements, preferred fabrics, sizes, etc." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-card min-h-[150px]" />
              <Button variant="gold" size="lg" className="w-full py-6">Request Wholesale Quote</Button>
            </motion.form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Wholesale;
