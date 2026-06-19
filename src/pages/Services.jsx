import React from "react";
import { motion } from "framer-motion";
import { FaUtensils, FaTruck, FaLeaf } from "react-icons/fa";

const Services = () => {
  return (
    <section className="py-20 bg-black text-white font-serif">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center"
        >
          Our Services
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-white/70 text-center mt-4 max-w-2xl mx-auto"
        >
          We provide quality food and excellent service to make your experience unforgettable.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -8 }}
            className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-orange-500/20"
          >
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <FaUtensils className="text-5xl text-orange-500 mx-auto mb-6" />
            </motion.div>

            <h3 className="text-xl font-semibold mb-3">Fine Dining</h3>

            <p className="text-white/70">
              Enjoy delicious meals prepared by professional chefs using fresh ingredients.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -8 }}
            className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-orange-500/20"
          >
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <FaTruck className="text-5xl text-orange-500 mx-auto mb-6" />
            </motion.div>

            <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>

            <p className="text-white/70">
              Quick and reliable delivery ensuring your food arrives hot and fresh.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -8 }}
            className="bg-white/5 border border-white/10 rounded-xl p-8 text-center hover:shadow-lg hover:shadow-orange-500/20"
          >
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <FaLeaf className="text-5xl text-orange-500 mx-auto mb-6" />
            </motion.div>

            <h3 className="text-xl font-semibold mb-3">Fresh Ingredients</h3>

            <p className="text-white/70">
              We use organic and high-quality ingredients for healthy and tasty meals.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Services;