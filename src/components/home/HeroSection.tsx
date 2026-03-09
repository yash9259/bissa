import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-model.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,hsl(var(--cream))_0%,#f6efe3_55%,#efe4d0_100%)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-16 top-24 h-56 w-56 rounded-full bg-[hsl(var(--gold))]/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 pt-28 pb-20 max-[374px]:pt-24 max-[374px]:pb-14 lg:px-8 lg:pt-36 lg:pb-28">
        <div className="grid items-center gap-12 max-[374px]:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-6 inline-flex items-center border border-black/10 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-black/70"
            >
              BAISAA FASHION
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-2xl font-heading text-5xl font-semibold leading-[0.95] text-[hsl(var(--charcoal))] md:text-6xl lg:text-7xl"
            >
              Premium Men&apos;s Fashion
              <br />
              Built for Retail Businesses
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-[374px]:mt-5 max-w-xl text-lg leading-relaxed text-black/70 md:text-xl"
            >
              Factory direct wholesale garments supply for retailers across India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 max-[374px]:mt-7 flex flex-col gap-4 max-[374px]:gap-3 sm:flex-row"
            >
              <Button
                variant="hero"
                size="lg"
                className="h-auto min-h-12 rounded-none px-10 py-4 text-[12px] tracking-[0.18em] shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
                asChild
              >
                <Link to="/collections">Explore Collections</Link>
              </Button>

              <Button
                variant="gold-outline"
                size="lg"
                className="h-auto min-h-12 rounded-none border-black/80 px-10 py-4 text-[12px] tracking-[0.16em] text-black hover:border-[hsl(var(--gold-dark))]"
                asChild
              >
                <Link to="/partner">Become a Wholesale Partner</Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 36, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-[hsl(var(--gold))]/45" />
            <div className="absolute -bottom-6 -left-6 h-28 w-28 border border-black/35 bg-black/90" />
            <div className="relative aspect-[4/5] overflow-hidden border border-black/15 bg-black">
              <img
                src={heroImage}
                alt="Fashion model wearing modern men's clothing"
                className="h-full w-full object-cover object-[center_10%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
