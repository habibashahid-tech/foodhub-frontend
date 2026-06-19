import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white font-serif">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold">
            Food<span className="text-orange-500">Hub</span>
          </h2>

          <p className="mt-4 text-white/70">
            Serving delicious food made with love and fresh ingredients.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-white/70">
            {["Home", "Menu", "About", "Contact"].map((item) => (
              <motion.li
                key={item}
                whileHover={{ x: 5, color: "#f97316" }}
                className="cursor-pointer"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-semibold mb-4">Contact</h3>

          <ul className="space-y-2 text-white/70">
            <li>New York, USA</li>
            <li>+1 234 997 890</li>
            <li>info@foodhub.com</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-4">
            <motion.a
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer"
            >
              <FaFacebookF />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer"
            >
              <FaInstagram />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition cursor-pointer"
            >
              <FaTwitter />
            </motion.a>
          </div>
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="border-t border-white/10 text-center py-6 text-white/60 text-sm"
      >
        © {new Date().getFullYear()} FoodHub. All rights reserved.
      </motion.div>

    </footer>
  );
};

export default Footer;
