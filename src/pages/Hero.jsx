import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/rthero.jpg";

const Hero = () => {
  return (
    <section
      className="min-h-[70vh] bg-cover bg-center flex justify-center items-center font-serif"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="text-center text-white px-6">
        
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Discover your taste
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-4xl font-bold my-4"
        >
          Taste the Best
          <span className="text-orange-500"> Food </span>
          in Your City
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-xl mx-auto"
        >
          Fresh ingredients, professional chefs, and unforgettable flavors —
          delivered straight to your table.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-orange-500 rounded-lg"
        >
          Explore Menu
        </motion.button>

      </div>
    </section>
  );
};

export default Hero;