const testimonials = [
  {
    name: "Ravi Sharma",
    text: "ZoomCharge made my EV journey hassle-free. Super fast and easy to locate charging points!",
  },
  {
    name: "Priya Verma",
    text: "The best charging experience I’ve had. Affordable and eco-conscious — love it!",
  },
  {
    name: "Arjun Mehta",
    text: "Reliable network and great support. I charge my car daily with ZoomCharge.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-950 text-center px-6">
      <h2 className="text-4xl font-bold mb-12 text-cyan-400">What Users Say</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {testimonials.map((t, idx) => (
          <div key={idx} className="p-8 bg-gray-800 rounded-lg border border-gray-700">
            <p className="text-gray-300 italic mb-4">“{t.text}”</p>
            <h4 className="font-semibold text-cyan-400">- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
