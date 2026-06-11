import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section id="cta" className="cta-section relative overflow-hidden py-24">
      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-script text-4xl text-primary-foreground sm:text-5xl md:text-6xl"
        >
          Start distributing your music today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-4 max-w-md text-primary-foreground/70"
        >
          Join thousands of artists who trust Daisy Music Group to bring their sound to the world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <a href="#home" className="btn-filled-yellow text-base">
            Start Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
