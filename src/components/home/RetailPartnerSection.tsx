import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Check } from "lucide-react";
import retailPartnerImg from "@/assets/retail-partner.jpg";

const benefits = [
  "Factory Direct Pricing",
  "Reliable Inventory Supply",
  "High Demand Products",
  "Fast Delivery Across India",
];

const RetailPartnerSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    city: "",
    phone: "",
    product: "",
    monthly: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted! Our partnership team will contact you within 24 hours.");
    setFormData({ name: "", business: "", city: "", phone: "", product: "", monthly: "" });
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  return (
    <section className="py-24 max-[374px]:py-16 bg-background relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden border border-black/15 bg-card">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative min-h-[400px] lg:min-h-full"
          >
            <img
              src={retailPartnerImg}
              alt="Clothing store and fashion retailer"
              className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-gold text-xs tracking-[0.4em] uppercase font-body">Partnership</span>
              <h3 className="font-heading text-3xl md:text-4xl font-semibold text-primary-foreground mt-2">
                Grow Your Business With BAISAA
              </h3>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[linear-gradient(180deg,#fffaf0_0%,#ffffff_100%)] p-8 md:p-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-2 leading-tight">
              Become a BAISAA Fashion Retail Partner
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-gold" />
                  </div>
                  <span className="text-muted-foreground text-sm font-body">{benefit}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Name" value={formData.name} onChange={handleChange("name")} required className="bg-background border-border h-12" />
                <Input placeholder="Business Name" value={formData.business} onChange={handleChange("business")} required className="bg-background border-border h-12" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="City" value={formData.city} onChange={handleChange("city")} required className="bg-background border-border h-12" />
                <Input placeholder="Phone Number" value={formData.phone} onChange={handleChange("phone")} required className="bg-background border-border h-12" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Interested Product" value={formData.product} onChange={handleChange("product")} required className="bg-background border-border h-12" />
                <Input placeholder="Monthly Requirement" value={formData.monthly} onChange={handleChange("monthly")} required className="bg-background border-border h-12" />
              </div>
              <Button variant="hero" size="lg" className="w-full h-auto min-h-12 rounded-none py-4 mt-2 text-[12px] tracking-[0.18em]">
                Apply for Wholesale Partnership
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RetailPartnerSection;
