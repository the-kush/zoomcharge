import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-md fixed w-full z-50">
      <h1 className="text-2xl font-bold text-cyan-400">ZoomCharge</h1>
      <ul className="flex gap-6 text-gray-300">
        <li><Link to="/" className="hover:text-cyan-400">Home</Link></li>
        <li><a href="#features" className="hover:text-cyan-400">Features</a></li>
        <li><a href="#testimonials" className="hover:text-cyan-400">Reviews</a></li>
        <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
      </ul>
    </nav>
  );
}

