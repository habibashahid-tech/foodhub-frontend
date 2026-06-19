import React from "react";
import { motion } from "framer-motion";
import aboutImg from "../assets/rthero.jpg";

const About = () => {
  return (
    <section className="py-20 bg-black text-white font-serif">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              About <span className="text-orange-500">Us</span>
            </h2>

            <p className="mt-6 text-white/70 leading-relaxed">
              At FoodHub, we believe great food brings people together. Our chefs
              use fresh ingredients and proven recipes to serve meals that
              satisfy both heart and soul.
            </p>

            <p className="mt-4 text-white/70 leading-relaxed">
              With years of experience and passion for quality, we aim to deliver
              unforgettable dining experiences to every customer.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-orange-500 hover:bg-orange-600 transition px-8 py-3 rounded-full font-semibold"
            >
              Learn More
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={aboutImg}
              alt="About us"
              className="rounded-2xl w-full object-cover shadow-lg"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
