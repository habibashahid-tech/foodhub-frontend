import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Navbar from "../components/Navbar";

const Contact = () => {
  return (
    <section className="min-h-screen bg-black text-white pt-32 pb-20 font-serif">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold">
            Contact <span className="text-orange-500">Us</span>
          </h1>

          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch with us for reservations,
            questions, or feedback.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mt-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-orange-500 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-xl">Address</h3>
                <p className="text-white/70 mt-2">
                  123 Food Street, New York, USA
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-orange-500 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-xl">Phone</h3>
                <p className="text-white/70 mt-2">
                  +1 234 567 890
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-orange-500 text-2xl mt-1" />
              <div>
                <h3 className="font-semibold text-xl">Email</h3>
                <p className="text-white/70 mt-2">
                  info@foodhub.com
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold"
            >
              Send Message
            </motion.button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;