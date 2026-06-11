import { motion } from "framer-motion";
import { Upload, Globe, Headphones, BarChart3, Music, Shield, Megaphone } from "lucide-react";

const services = [
  { icon: Music, title: "Music\nDistribution", desc: "Get your music on every major platform worldwide." },
  { icon: Shield, title: "Rights\nManagement", desc: "Protect your catalog and manage licensing effortlessly." },
  { icon: Megaphone, title: "Music\nPromotion", desc: "Tailored marketing campaigns to grow your audience." },
  { icon: BarChart3, title: "Analytics &\nReporting", desc: "Real-time data on streams, revenue, and audience insights." },
  { icon: Upload, title: "Music\nPublishing", desc: "Collect royalties from every source worldwide." },
  { icon: Globe, title: "Global\nReach", desc: "Deliver to 200+ countries and territories instantly." },
  { icon: Headphones, title: "Artist\nSupport", desc: "Dedicated support team to help you every step of the way." },
];

const DistributionSection = () => {
  return (
    <section id="distribution" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-script text-4xl text-primary sm:text-5xl">What we do</h2>
          <p className="mt-3 font-display text-lg font-semibold text-foreground sm:text-xl">
            Here to grow together with your creative journey.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="feature-card group cursor-pointer"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <s.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="whitespace-pre-line font-display text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DistributionSection;
