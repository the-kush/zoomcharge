import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 bg-linear-to-b from-gray-900 to-black px-4">
      <Helmet>
        <title>ZoomCharge | Power Up. Drive Further.</title>
        <meta name="description" content="ZoomCharge is the future of fast EV charging — efficient, reliable, and ready when you are." />
        <meta name="keywords" content="ZoomCharge, EV charging, clean energy, fast charging" />
      </Helmet>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-b from-green-400 to-cyan-500"
      >
        Power Up. Drive Further. Instantly.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl"
      >
        Experience next-gen EV charging with ZoomCharge — fast, reliable, and everywhere you go.
      </motion.p>

      <motion.a
        href="#features"
        whileHover={{ scale: 1.05 }}
        className="mt-10 px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-full transition-all"
      >
        Explore Features
      </motion.a>
    </section>
  );
}
