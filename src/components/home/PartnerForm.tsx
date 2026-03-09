import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const PartnerForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    phone: "",
    city: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Our team will contact you within 24 hours.");
    setFormData({ name: "", business: "", phone: "", city: "" });
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Join Us</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mt-3">
              Become a Partner
            </h2>
            <p className="text-muted-foreground mt-4">
              Register your interest and our team will reach out with exclusive wholesale pricing.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-card border-border h-12"
              />
              <Input
                placeholder="Business Name"
                value={formData.business}
                onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                required
                className="bg-card border-border h-12"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="bg-card border-border h-12"
              />
              <Input
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="bg-card border-border h-12"
              />
            </div>
            <Button variant="gold" size="lg" className="w-full py-6">
              Register as Wholesale Partner
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default PartnerForm;
