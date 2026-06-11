import { motion } from "framer-motion";
import heroIllustration from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section id="home" className="hero-section wavy-divider relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      {/* Pink decorative wave line */}
      <div className="pink-wave-line bottom-[70px] left-0" />

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-script text-center text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl md:text-7xl"
      >
        Release Your Music.
        <br />
        Own Your Future.
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="my-4 animate-float"
      >
        <img
          src={heroIllustration}
          alt="Musicians around the globe"
          width={420}
          height={315}
          className="mx-auto max-w-sm drop-shadow-2xl sm:max-w-md"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-display text-lg font-semibold text-primary-foreground sm:text-2xl"
      >
        Label & Artist Services Provider
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mx-auto mt-2 max-w-lg text-center text-sm text-primary-foreground/70 sm:text-base"
      >
        Free global music distribution for artists and labels.
        <br />
        Keep control, grow your revenue.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-6"
      >
        <a href="#cta" className="btn-outline-light text-base">
          Apply Now!
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
