import { motion } from "framer-motion";

const usps = [
  { num: "01", title: "FREE DISTRIBUTION", desc: "100% free option — no upfront costs, ever" },
  { num: "02", title: "FULL OWNERSHIP", desc: "Keep 100% of your rights and masters" },
  { num: "03", title: "FAST RELEASE", desc: "Your music live in 24–48 hours on all platforms" },
  { num: "04", title: "TRANSPARENCY", desc: "Real-time royalty tracking, no hidden fees" },
  { num: "05", title: "INDEPENDENCE", desc: "Built for independent artists and labels" },
  { num: "06", title: "SCALABILITY", desc: "From solo artist to full label — we grow with you" },
];

const WhyDaisySection = () => {
  return (
    <section id="why-daisy" className="hero-section wavy-divider relative overflow-hidden py-24">
      <div className="container relative z-10 mx-auto px-6">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-script text-4xl text-primary-foreground sm:text-5xl">Why Daisy?</h2>
            <p className="mt-3 font-display text-lg font-semibold text-primary-foreground/90 sm:text-xl">
              We fulfill your every need.
            </p>
          </motion.div>

          <div className="space-y-8">
            {usps.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-5"
              >
                <span className="number-badge">{item.num}</span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-widest text-primary-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDaisySection;
