import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ forever",
    features: ["Basic distribution", "Standard support", "Keep 100% royalties"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/ month",
    features: ["Faster releases (24h)", "Advanced analytics", "Priority support", "Pre-save links"],
    highlighted: true,
  },
  {
    name: "Partner / Label",
    price: "Custom",
    period: "",
    features: ["Revenue splits", "Multi-artist management", "Dedicated support", "Custom contracts"],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-script text-4xl text-primary sm:text-5xl">Pricing</h2>
          <p className="mt-3 font-display text-lg font-semibold text-foreground sm:text-xl">
            Start free. Upgrade when you're ready.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl border-2 p-8 transition-all ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-xl shadow-primary/10"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <div className="mt-4">
                <span className="font-display text-4xl font-bold text-primary">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "btn-filled-yellow"
                    : "border-2 border-primary/20 text-primary hover:bg-primary/5"
                }`}
              >
                {plan.name === "Partner / Label" ? "Contact Us" : "Get Started"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
