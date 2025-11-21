import { motion } from "framer-motion";

const features = [
  {
    title: "Lightning-Fast Charging ⚡",
    desc: "Get your EV charged up to 80% in under 20 minutes with our next-gen stations.",
  },
  {
    title: "Nationwide Network 🌐",
    desc: "Access thousands of ZoomCharge points conveniently placed across cities and highways.",
  },
  {
    title: "Eco-Friendly Energy 🌱",
    desc: "Powered by renewable sources to ensure a sustainable and greener tomorrow.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-900 text-center px-6">
      <h2 className="text-4xl font-bold mb-12 text-cyan-400">Our Features</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="p-8 bg-gray-800 rounded-lg shadow-lg border border-gray-700"
          >
            <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

