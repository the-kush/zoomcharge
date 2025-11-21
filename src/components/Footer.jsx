export default function Footer() {
  return (
    <footer id="contact" className="bg-black py-12 text-center border-t border-gray-800">
      <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Join the Future of Charging</h2>
      <p className="text-gray-400 mb-6">
        Have questions? <a href="mailto:support@zoomcharge.com" className="text-cyan-400 underline">Email Us</a>
      </p>
      <div className="text-gray-500 text-sm">
        © {new Date().getFullYear()} ZoomCharge. All rights reserved.
      </div>
    </footer>
  );
}
