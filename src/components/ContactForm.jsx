import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";

export default function ContactForm() {
  const form = useRef();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setSent(true);
          setLoading(false);
          form.current.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 text-center px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-cyan-400 mb-6"
      >
        Get in Touch
      </motion.h2>
      <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
        Have a question or partnership idea? We’d love to hear from you. Fill out the form below, and we’ll get back within 24 hours.
      </p>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-2xl mx-auto grid gap-6 bg-gray-800 p-8 rounded-lg border border-gray-700"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="px-4 py-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-400 outline-none"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="px-4 py-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-400 outline-none"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          required
          className="px-4 py-3 rounded bg-gray-700 text-white border border-gray-600 focus:border-cyan-400 outline-none"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={loading}
          className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-full transition-all"
        >
          {loading ? "Sending..." : "Send Message"}
        </motion.button>
      </form>

      {sent && (
        <p className="text-green-400 mt-6 font-semibold">
          ✅ Your message has been sent successfully!
        </p>
      )}
    </section>
  );
}
